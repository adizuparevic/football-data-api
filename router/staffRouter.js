import express from "express";
import {addStaff,assignStaff,getStaff,addManagerStatistic,changeRole} from "../Controller/staffController.js";
const router=express.Router()

router.post("/addstaff",addStaff)
router.post("/assign",assignStaff)
router.get("/get",getStaff)
router.post("/addmanagerstat",addManagerStatistic)
router.post("/changerole",changeRole)
export default router