import mongoose from "mongoose";

const clubSchema=mongoose.Schema({
clubName:{type:String ,required:true},
founded:{type:Number,required:true},
country:{type:String,required:true},
city:{type:String,required:true},
stadium:{type:String,required:true},
capacity:{type:Number,required:true},
logo:{type:String,required:false},
trophies:{
type:[
{
    competitionName:{type:String,required:true},
    year:{type:Number,required:true},
    Picoftroph:{type:String,required:true}


}
    ],
    default:[]
},
players:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Player",
    }
],
staff:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Staff"
    }
],
value:{
  type:String,
  default:null
}





})

const clubModel=mongoose.model("Club",clubSchema)
export default clubModel