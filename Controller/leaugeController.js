import Country from "../models/countryModel.js"
import clubModel from "../models/clubModel.js"
import { ERROR_MESSAGE } from "../errorHandler.js"

const addCountry = async (req, res) => {
    const { countryName, federation, leaugeName } = req.body

    try {
        if ([countryName, federation, leaugeName].some(i => i == null || i === "")) {
            return res.status(400).json({ message: "Check all fields" })
        }

        const find = await Country.findOne({ countryName })
        if (find) {
            return res.status(409).json({ message: "The country with same name is already exists" })
        }

        const countryObj = new Country({
            countryName,
            federation: federation.toUpperCase(),
            leaugeName
        })

        await countryObj.save()
        res.status(201).json({ data: countryObj })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const addClubToCountry = async (req, res) => {
    const { clubId, leaugeId } = req.body

    try {
        if ([clubId, leaugeId].some(i => i == null || i === "")) {
            return res.status(400).json({ message: "Please check all fields" })
        }

        const find = await clubModel.findById(clubId)
        const findLeauge = await Country.findById(leaugeId)

        if (!find || !findLeauge) {
            return res.status(404).json({ message: "Leauge or club not found" })
        }

        if (findLeauge.teams.includes(clubId)) {
            return res.status(409).json({ message: "Team already exists" })
        }

        if (findLeauge.countryName.toString() !== find.country.toString()) {
            return res.status(409).json({ message: "Team can't be added to a different country" })
        }

        findLeauge.teams.push(clubId)
        await findLeauge.save()

        res.status(200).json("Club successfully added to a leauge")

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

const getTeamsFromLeauge = async (req, res) => {
    const { countryId } = req.body

    try {
        const club = await Country
            .findById(countryId)
            .populate("teams", "clubName founded city stadium trophies")

        if (!club) {
            return res.status(404).json({ message: `Club ${ERROR_MESSAGE[404]}` })
        }

        res.status(200).json({ message: club.teams })

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export { addCountry, addClubToCountry, getTeamsFromLeauge }
