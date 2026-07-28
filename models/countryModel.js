import mongoose from "mongoose";

const countrySchema=mongoose.Schema({
    countryName:{type:String,required:true},
    federation:{type:String,enum:["UEFA","AFC","CONCACAF","CONMEBOL","OFC"],required:true},
    leaugeName:{type:String,default:null},
    teams:{
        type:[
            {
             type:mongoose.Schema.Types.ObjectId,
             ref:"Club",
            required:false,
           
            },
          

        ],
        default:[]
    }


})
const Country=mongoose.model("Country",countrySchema)
export default Country