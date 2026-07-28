import express from 'express'
import upload from '../utils/upload.js'

import { addPlayer,getPlayer,deletePlayer,addValue,addStat,addFormerClub,addPic,retPlayer } from '../Controller/playersController.js'
const router=express.Router()

router.post("/",addPlayer)

router.get("/:id",getPlayer)
router.delete("/:id",deletePlayer)
router.post("/:id/addValue", addValue)
router.post("/:id/addstats",addStat)
router.post("/:id/addformerclub",addFormerClub)
router.post("/image/:id",upload.single("image"),addPic)
router.post("/retire",retPlayer)
export default router