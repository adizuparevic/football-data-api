import clubModel from "../models/clubModel.js"
import Player from "../models/playerModel.js"
import { v2 as cloudinary } from "cloudinary"
import { ERROR_MESSAGE } from "../errorHandler.js"
import fs from "fs/promises"
import { formatedValue } from "../formatedValue.js"

const addClub = async (req, res) => {
    const { clubName, founded, country, city, stadium, capacity } = req.body

    try {
        if (!clubName || !founded || !country || !city || !stadium || !capacity) {
            return res.status(400).json({ message: "Please check all fields" })
        }

        const currentYear = new Date().getFullYear()

        if (capacity < 0 || capacity > 120000)
            return res.status(409).json({ message: "Capacity is not in range" })

        if (founded < 1850 || founded > currentYear)
            return res.status(409).json({ message: "Founded year is not in range" })

        const findClub = await clubModel.findOne({ clubName })
        if (findClub)
            return res.status(409).json({ message: "The club already exists" })

        const saveClub = new clubModel({
            clubName,
            founded,
            country,
            city,
            stadium,
            capacity
        })

        await saveClub.save()
        res.status(201).json(saveClub)

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const addLogo = async (req, res) => {
    const { id } = req.params
    const alowedTypes = ["image/jpeg", "image/png"]

    try {
        if (!req.file)
            return res.status(400).json({ message: "Please upload logo" })

        if (!alowedTypes.includes(req.file.mimetype)) {
            await fs.unlink(req.file.path)
            return res.status(400).json({ message: "Invalid file type" })
        }

        const logo = await cloudinary.uploader.upload(req.file.path, {
            folder: "uploads"
        })

        await fs.unlink(req.file.path)

        const uploadLogo = await clubModel.findByIdAndUpdate(
            id,
            { logo: logo.secure_url },
            { new: true }
        )

        if (!uploadLogo)
            return res.status(404).json({ message: "Club not found" })

        res.status(200).json({
            message: "Logo successfully uploaded",
            img: logo.secure_url,
            club: uploadLogo
        })

    } catch (error) {
        if (req.file?.path) await fs.unlink(req.file.path).catch(() => {})
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const addPlayer = async (req, res) => {
    const { playerId, clubId } = req.body

    try {
        const club = await clubModel.findById(clubId)
        if (!club)
            return res.status(404).json({ message: `Club ${ERROR_MESSAGE[404]}` })

        const player = await Player.findByIdAndUpdate(
            playerId,
            { currentClub: clubId },
            { new: true }
        )

        if (!player)
            return res.status(404).json({ message: `Player ${ERROR_MESSAGE[404]}` })

        if (!club.players.includes(playerId)) {
            club.players.push(playerId)

            if (player.value !== null) {
                const formated = await formatedValue(clubId, playerId, 1)
                club.value = formated
            }

            await club.save()
        }

        res.status(200).json({
            message: "Player successfully added to club",
            player,
            club
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const removePlayer = async (req, res) => {
    const { playerId, clubId } = req.body

    try {
        const club = await clubModel.findById(clubId)
        const player = await Player.findById(playerId)

        if (!club || !player)
            return res.status(404).json({ message: "Not found" })

        player.currentClub = null

        if (!player.formerClubs.includes(clubId)) {
            player.formerClubs.push(clubId)
            await player.save()
        }

        if (club.players.includes(playerId)) {
            club.players.pull(playerId)

            if (player.value == null) player.value = "0"

            const formated = await formatedValue(clubId, playerId, Number(2))
            club.value = formated
     
/*
            if (club.value === "0") club.value = ""
            if (club.players.length === 0) club.value = null
*/
            await club.save()
        }

        res.status(200).json({ message: "Player removed successfully" })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const getPlayer = async (req, res) => {
    const { id } = req.body

    try {
        const club = await clubModel
            .findById(id)
            .populate("players", "name lastname value")

        if (!club)
            return res.status(404).json({ message: "Not found" })

        res.status(200).json(club.players)

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const getStaff = async (req, res) => {
    const { id } = req.body

    try {
        const staff = await clubModel.findById(id).populate("staff")
        if (!staff)
            return res.status(404).json({ message: "Club not found" })

        res.status(200).json({
            message: "Staff fetched successfully",
            data: staff.staff
        })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const addtrophy = async (req, res) => {
    const { competitionName, year } = req.body
    const { id } = req.params
    const alowedTypes = ["image/jpeg", "image/png"]

    try {
        if (!competitionName || !year)
            return res.status(400).json({ message: "Please check all fields" })

        if (!req.file)
            return res.status(400).json({ message: "Trophy photo not uploaded" })

        if (!alowedTypes.includes(req.file.mimetype)) {
            await fs.unlink(req.file.path)
            return res.status(400).json({ message: "Invalid file type" })
        }

        const url = await cloudinary.uploader.upload(req.file.path, {
            folder: "uploads"
        })

        await fs.unlink(req.file.path)

        const find = await clubModel.findById(id)
        if (!find)
            return res.status(404).json({ message: "Club not found" })

        const exist = find.trophies.some(
            t => t.year === Number(year) && t.competitionName === competitionName
        )

        if (exist)
            return res.status(409).json({
                message: "You can't add the same competition in the same year"
            })

        const troph = {
            competitionName,
            year,
            Picoftroph: url.secure_url
        }

        find.trophies.push(troph)
        await find.save()

        res.status(201).json(troph)

    } catch (error) {
        if (req.file?.path) await fs.unlink(req.file.path).catch(() => {})
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export {
    addClub,
    addLogo,
    addPlayer,
    removePlayer,
    getPlayer,
    getStaff,
    addtrophy
}
