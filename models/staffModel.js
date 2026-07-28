import mongoose from "mongoose";
import { STAFF_ROLE } from "../staffRole.js";
const staffSchema=mongoose.Schema({
    firstname:{type:String,required:true},
    lastname:{type:String,required:true},
    age:{type:Number,required:true},
    country:{type:String,required:true},
    club:{type:mongoose.Schema.Types.ObjectId,ref:"Club",default:null},
  role:{type:String,enum:{values:STAFF_ROLE,message: "{VALUE} isn't valid role"},default:"Manager"},

stats:{
type:[
{
    match:{type:Number,default:null},
    wins:{type:Number,default:null},
    
    loss:{type:Number,default:null},
    draws:{type:Number,default:null},
    percentageofWin:{type:Number,default:null},
    percentageofLoss:{type:Number,default:null},
    percentageofDraw:{type:Number,default:null},
    pointsPerGame:{type:Number,default:null},
    trophies:{type:Number,default:null}

}
],
    default:[],
}
})
const staffModel=mongoose.model("Staff",staffSchema)
export default staffModel