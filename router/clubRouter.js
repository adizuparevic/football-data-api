import express from "express";
import upload from "../utils/upload.js";

const router = express.Router();
import {
  addClub,
  addLogo,
  addPlayer,
  removePlayer,
  getPlayer,
  getStaff,
  addtrophy,
} from "../Controller/clubsController.js";
router.post("/addClub", addClub);
router.post("/addlogo/:id", upload.single("logo"), addLogo);
router.post("/addToClub", addPlayer);
router.post("/removefromclub", removePlayer);
router.get("/getplayers", getPlayer);
router.get("/getstaff", getStaff);
router.post("/addtrophy/:id", upload.single("trophy"), addtrophy);

export default router;
