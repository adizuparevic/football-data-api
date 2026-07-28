import mongoose from "mongoose";

const playerSchema = mongoose.Schema({
    name: {
        type: String,
        required: true

    },
    lastname: {
        type: String,
        required: true
    },

    PlaceOfBirth: {
        type: String,
        required: false
    },
    Citizenship: {
        type: String,
        required: true
    },
    Position: {
        type: String,
        required: true
    },
    Foot: {
        type: String,
        required: true
    },
    currentClub: {
        
        type: mongoose.Schema.Types.ObjectId,
        ref:"Club",
        required: false
        
    },
value:{
  type:String,
  default:null
},

Stats:{
   
type:[
{
sesson:{type:String,default:0,required:false},
games:{type:Number,default:0,required:false},
goals:{type:Number,default:0},
goalspergame:{type:Number,default:null},
assist:{type:Number,default:0},
assistpergame:{type:Number,default:0},
goalInvolments:{type:Number,default:0},
Shots:{type:Number,default:0},
shootsontarget:{type:Number,default:0},
shootaccuracy:{type:Number,default:0},
keypasses:{type:Number,default:0},
trophies:{type:Number,default:0}
}
],
default:[]




 
},
formerClubs:{
type:[
    {
     clubname:{type:String,required:false},
     yearJoin:{type:Number,required:false},
     yearLeft:{type:Number,required:false},
     numberOfGames:{type:Number,required:false},

     
    },
],
default:[]
},
Picture:{
type:String,
default:"",
required:false
},
isActive:{
    type:Boolean,
    default:true
},



})
const Player = mongoose.model("Player", playerSchema)
export default Player