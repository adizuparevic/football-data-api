import Player from "../models/playerModel.js";
import ClubModel from "../models/clubModel.js";
import clubModel from "../models/clubModel.js";
import { v2 as cloudinary } from "cloudinary";
import { ERROR_MESSAGE } from "../errorHandler.js";
import {
  formatedValue,
  formatedPlayerValue,
  convertPlayerValueToNumber,
  convertClubValueToNumber,
} from "../formatedValue.js";
import fs from "fs/promises";

const addPlayer = async (req, res) => {
  try {
    const {
      name,
      lastname,
      PlaceOfBirth,
      Citizenship,
      Position,
      Foot,
      currentClub,
    } = req.body;

    if (
      [name, lastname, PlaceOfBirth, Citizenship, Position, Foot].some(
        (i) => i == null || i === "",
      )
    )
      return res.status(400).json({ message: ERROR_MESSAGE[400] });

    const isexist = await Player.findOne({ name, lastname });
    if (isexist)
      return res.status(409).json({ message: `Player ${ERROR_MESSAGE[409]}` });

    const player = new Player({
      name,
      lastname,
      PlaceOfBirth,
      Citizenship,
      Position,
      Foot,
      currentClub,
    });

    await player.save();
    res.status(201).json({ data: player });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const getPlayer = async (req, res) => {
  try {
    const { id } = req.params;

    const findPlayer = await Player.findById(id).select("-__v");
    if (!findPlayer)
      return res
        .status(404)
        .json({ message: `Player is ${ERROR_MESSAGE[404]}` });

    res.status(200).json({ data: findPlayer });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const findPlayer = await Player.findByIdAndDelete(id);
    if (!findPlayer)
      return res
        .status(404)
        .json({ message: `Player is ${ERROR_MESSAGE[404]}` });

    res.status(200).json({ message: "Player is successfully deleted" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const addValue = async (req, res) => {
  const { value } = req.body;
  const id = req.params.id.trim();
  try {
    const findPlayer = await Player.findById(id);
    const findClub = await clubModel.findById(findPlayer.currentClub);

    if (!findPlayer)
      return res
        .status(404)
        .json({ message: `Player is ${ERROR_MESSAGE[404]}` });

    if (value < 0 || value > 300000000)
      return res.status(400).json({ message: "Value range is not correct" });

    if (!findPlayer.isActive)
      return res.status(409).json({ message: "Player is not active" });

    const currentValue = await convertPlayerValueToNumber(id);
    if (currentValue == value)
      return res
        .status(409)
        .json({ message: "The player value is not change" });
    if (findPlayer.currentClub == null) {
      findPlayer.value = formatedPlayerValue(value);
      await findPlayer.save();
      return res
        .status(202)
        .json({ message: "The price of free agent successfully updated" });
    }
    let currentClubValue = await convertClubValueToNumber(findClub._id);
    if (findPlayer.currentClub.equals(findClub._id)) {
      currentClubValue -= currentValue;
      const newVal = formatedPlayerValue((currentClubValue += value));
      const newplayerValue = formatedPlayerValue(value);

      findPlayer.value = newplayerValue;
      findClub.value = newVal;
    }

    await findPlayer.save();
    await findClub.save();

    res.status(200).json({ message: "Player value successfully updated" });
  } catch (error) {
    res.status(500).json(error.message);
    console.log(error.message);
  }
};

const addStat = async (req, res) => {
  const { id } = req.params;
  const {
    sesson,
    games,
    goals,
    assist,
    Shots,
    shootsontarget,
    keypasses,
    trophies,
  } = req.body;
  try {
    if (
      [
        sesson,
        games,
        goals,
        assist,
        Shots,
        shootsontarget,
        keypasses,
        trophies,
      ].some((i) => i == null || i === "")
    )
      return res.status(400).json({ message: "Please check all fields" });
    if (
      goals < 0 ||
      assist < 0 ||
      trophies < 0 ||
      games < 0 ||
      Shots < 0 ||
      shootsontarget < 0 ||
      keypasses < 0
    )
      return res.status(400).json({
        message:
          "goal or assist or trophies  or shot or shootsoftarget or keypasses must be greater or games then zero",
      });
    const find = await Player.findById(id);
    if (!find)
      return res.status(404).json({ message: `Player ${ERROR_MESSAGE[404]}` });
    const goalInvolments = goals + assist;
    const y = Number(sesson);
    const suff = (y + 1) % 100;
    const formatedSess = `${String(y)}/${String(suff).padStart(2, "0")}`;
    const isyear = find.Stats.some((v) => v.sesson === formatedSess);
    if (isyear)
      return res.status(409).json({
        message: `The sesson ${ERROR_MESSAGE[409]} in player statistic`,
      });

    await Player.findByIdAndUpdate(
      id,
      {
        $push: {
          Stats: {
            sesson: formatedSess,
            games,
            goals,
            goalspergame: (goals / games).toFixed(2),
            assist,
            assistpergame: (assist / games).toFixed(2),
            goalInvolments,
            Shots,
            shootsontarget,
            shootaccuracy: ((shootsontarget / Shots) * 100).toFixed(2),
            keypasses,
            trophies,
          },
        },
      },
      { new: true },
    );

    res.status(200).json({ message: "Success" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const addFormerClub = async (req, res) => {
  const { id } = req.params;

  const { clubname, yearJoin, yearLeft, numberOfGames } = req.body;
  try {
    if (
      [clubname, yearJoin, yearLeft, numberOfGames].some(
        (i) => i == null || i === "",
      )
    )
      return res.status(400).json({ message: ERROR_MESSAGE[400] });

    const findClub = await clubModel.findOne({ clubName: clubname });
    const clubid = findClub._id;
    const find = await Player.findById(id);
    if (!find) return res.status(404).json({ message: ERROR_MESSAGE[404] });
    if (!findClub)
      return res.status(404).json({ message: `Club ${ERROR_MESSAGE[404]}` });
    if (find.formerClubs.some((i) => i.clubname === clubname))
      return res.status(409).json({ message: `Club ${ERROR_MESSAGE[409]}` });
    if (
      find.formerClubs.some(
        (i) => i.yearJoin == yearJoin || i.yearLeft == yearLeft,
      )
    )
      return res
        .status(409)
        .json({ message: "This club period already exists" });
    if (!(yearJoin <= yearLeft))
      return res
        .status(400)
        .json({ message: "yearJoin cannot be greater than yearLeft" });

    if (find.currentClub && find.currentClub.equals(clubid)) {
      find.currentClub = null;
      findClub.players.pull(id);

      findClub.value = await formatedValue(findClub.id, id, Number(2));

      await find.save();
      await findClub.save();
      await Player.findByIdAndUpdate(
        id,
        {
          $push: {
            formerClubs: {
              clubname,
              yearJoin,
              yearLeft,
              numberOfGames,
            },
          },
        },
        { new: true },
      );

      return res.status(202).json({
        message: "The current club successfully added to former club",
      });
    }

    await Player.findByIdAndUpdate(
      id,
      {
        $push: {
          formerClubs: {
            clubname,
            yearJoin,
            yearLeft,
            numberOfGames,
          },
        },
      },
      { new: true },
    );

    res.status(200).json({ message: "former club added" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const addPic = async (req, res) => {
  const { id } = req.params;
  const alowedTypes = ["image/jpeg", "image/png"];
  try {
    if (!req.file) return res.status(400).json({ message: "No image upload" });

    if (!alowedTypes.includes(req.file.mimetype)) {
      await fs.unlink(req.file.path);
      return res.status(400).json({ message: "Invalid file type" });
    }
    const img = await cloudinary.uploader.upload(req.file.path, {
      folder: "uploads",
    });
    await fs.unlink(req.file.path);

    const updatePlayer = await Player.findByIdAndUpdate(
      id,
      { Picture: img.secure_url },
      { new: true },
    );
    if (!updatePlayer) return res.status(404).json({ message: "Not found" });

    res.status(200).json({
      message: "Photo upload successfully",
      image: img.secure_url,
      player: updatePlayer,
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const retPlayer = async (req, res) => {
  const { id } = req.body;
  try {
    if (!id) return res.status(400).json({ message: "Please send playerId" });

    const find = await Player.findById(id);
    if (!find) return res.status(404).json({ message: "Not found" });

    if (!find.isActive)
      return res.status(409).json({ message: "Player is already retired" });

    const findClub = await ClubModel.findById(find.currentClub);
    if (findClub.players.includes(id)) {
      findClub.players.pull(id);
      const formatedVal = await formatedValue(findClub.id, id, Number(2));
      findClub.value = formatedVal;

      find.value = null;
      find.currentClub = null;
      if (findClub.players.length == 0) findClub.value = null;
    }

    find.isActive = false;

    await findClub.save();
    await find.save();

    return res
      .status(200)
      .json({ message: "The player is successfully retired" });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

export {
  addPlayer,
  getPlayer,
  deletePlayer,
  addValue,
  addStat,
  addFormerClub,
  addPic,
  retPlayer,
};
