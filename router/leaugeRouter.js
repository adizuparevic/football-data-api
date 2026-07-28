import express from "express";
import {addCountry,addClubToCountry,getTeamsFromLeauge} from "../Controller/leaugeController.js";
const router=express.Router()

router.post("/addcountry",addCountry)
router.post("/addclub",addClubToCountry)
router.get("/get",getTeamsFromLeauge)
export default router