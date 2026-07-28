import staffModel from "../models/staffModel.js"
import clubModel from "../models/clubModel.js"
import { ERROR_MESSAGE } from "../errorHandler.js"
import { STAFF_ROLE } from "../staffRole.js"

const addStaff = async (req, res) => {
  const { firstname, lastname, age, country, club, role } = req.body
  try {
    if ([firstname, lastname, age, country].some(i => i == null || i === "")) {
      return res.status(422).json({ message: "Please check all fields" }) 
    }

    const findStaff = await staffModel.findOne({ firstname, lastname })

    if (findStaff) {
      return res.status(409).json({ message: "The same staff already exists" }) 
    }

    const addStaff = new staffModel({
      firstname,
      lastname,
      age,
      country,
    })

    await addStaff.save()
    res.status(201).json({
      message: "Staff created successfully",
      data: addStaff
    })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal server error" })
  }
}

const assignStaff = async (req, res) => {
  const { staffId, clubId } = req.body
  try {
    const findstaff = await staffModel.findById(staffId)
    const findClub = await clubModel.findById(clubId)

    if (!findstaff || !findClub) {
      return res.status(404).json({ message: "Not found club or staff" })
    }

    if (findstaff.club) {
      return res.status(409).json({ message: "Staff already has a club" })
    }

    findstaff.club = clubId
    await findstaff.save()

    if (!findClub.staff.includes(staffId)) {
      findClub.staff.push(staffId)
      await findClub.save()
    }

    res.status(200).json({ message: "Staff added to a club" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal server error" })
  }
}

const getStaff = async (req, res) => {
  try {
    const staff = await staffModel.find().populate("club")
    if (!staff || staff.length === 0) {
      return res.status(404).json({ message: "Staff not found" })
    }

    res.status(200).json({
      message: "Staff fetched successfully",
      data: staff
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal server error" })
  }
}

const addManagerStatistic = async (req, res) => {
  const { wins, loss, draws, trophies, staffID } = req.body
  try {
    if ([wins, loss, draws, trophies, staffID].some(v => v === null || v === "")) {
      return res.status(422).json({ message: "Please check fields" })
    }

    const findStaff = await staffModel.findById(staffID)

    if (!findStaff) return res.status(404).json({ message: "Staff not found" })
    if (findStaff.role !== "Manager") return res.status(403).json({ message: "Found staff is not a manager" })
    if ([wins, draws, loss, trophies].some(v => v < 0)) return res.status(422).json({ message: "Values cannot be negative" })
    if (wins + draws + loss === 0) return res.status(422).json({ message: "At least one match must be played" })

    const sum = wins + draws + loss
    const ppg = wins * 3 + draws * 1

    const statObj = {
      match: sum,
      wins,
      loss,
      draws,
      percentageofWin: (wins / sum).toFixed(2),
      percentageofLoss: (loss / sum).toFixed(2),
      percentageofDraw: (draws / sum).toFixed(2),
      pointsPerGame: (ppg / sum).toFixed(2),
      trophies
    }

    findStaff.stats.push(statObj)
    await findStaff.save()

    res.status(201).json({ message: "Statistic added successfully", stats: statObj })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal server error" })
  }
}

const changeRole = async (req, res) => {
  const { roletoChange, staffId } = req.body
  try {
    if ([roletoChange, staffId].some(i => i == null || i === "")) {
      return res.status(422).json({ message: "Please check all fields" })
    }

    const find = await staffModel.findById(staffId)
    if (!find) return res.status(404).json({ message: `Staff ${ERROR_MESSAGE[404]}` })
    if (find.role === roletoChange) return res.status(409).json({ message: "Staff already has this role" })
    if (!STAFF_ROLE.includes(roletoChange)) {
      return res.status(422).json({ message: "Invalid role", allowed: STAFF_ROLE })
    }

    find.role = roletoChange
    await find.save()

    res.status(200).json({ message: "Role successfully changed" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal server error" })
  }
}

export { addStaff, assignStaff, getStaff, addManagerStatistic, changeRole }
