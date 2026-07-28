import clubModel from "./models/clubModel.js"
import Player from "./models/playerModel.js"
export const formatedValue = async (clubId, playerId,opt) => {
  try {
    const findClub = await clubModel.findById(clubId)
    const findPlayer = await Player.findById(playerId)

    if (!findClub) throw new Error("Club not found")
    if (!findPlayer) throw new Error("Player not found")

    let playerValue, clubValue

    if (!findPlayer.value) findPlayer.value = "0"
    if (!findClub.value) findClub.value = "0"


    if (findPlayer.value.endsWith("m")) {
      playerValue = parseFloat(findPlayer.value) * 1000000
    } else if (findPlayer.value.endsWith("k")) {
      playerValue = parseFloat(findPlayer.value) * 1000
    } else {
      playerValue = parseFloat(findPlayer.value)
    }

   
    if (findClub.value.endsWith("m")) {
      clubValue = parseFloat(findClub.value) * 1000000
    } else if (findClub.value.endsWith("k")) {
      clubValue = parseFloat(findClub.value) * 1000
    } else {
      clubValue = parseFloat(findClub.value)
    }

  if(opt<0 || opt>2)throw Error("Option must be 1 or 2")
   const choseVal=opt==1?clubValue + playerValue:Math.abs(clubValue-playerValue)

    return choseVal >= 1000000
      ? `${(choseVal/ 1000000).toFixed(2)}m`
      : choseVal >= 1000
      ? `${(choseVal / 1000).toFixed(2)}k`
      : `${choseVal}`

  } catch (error) {
    console.error("formatedValue error:", error.message)
    throw error
  }
}
export const formatedPlayerValue=(value)=>{
  
   return value >= 1000000
        ? `${(value / 1000000).toFixed(1)}m`
        : value >= 1000
        ? `${(value / 1000).toFixed(1)}k`
        : `${value}`;
}
export const convertPlayerValueToNumber=async(playerId)=>{
    const findPlayer = await Player.findById(playerId)
    let playerValue
if(!findPlayer)throw new Error("Player is not found")
try {
     if (findPlayer.value.endsWith("m")) {
      playerValue = parseFloat(findPlayer.value) * 1000000
    } else if (findPlayer.value.endsWith("k")) {
      playerValue = parseFloat(findPlayer.value) * 1000
    } else {
      playerValue = parseFloat(findPlayer.value)
    }
    
  
  
} catch (error) {
  console.log(error)
}
return playerValue
}
export const convertClubValueToNumber=async(clubId)=>{
  const findClub=await clubModel.findById(clubId)
  if(!findClub)throw new Error("Club not find")
    let clubValue
try {
   if (findClub.value.endsWith("m")) {
      clubValue = parseFloat(findClub.value) * 1000000
    } else if (findClub.value.endsWith("k")) {
      clubValue = parseFloat(findClub.value) * 1000
    } else {
      clubValue = parseFloat(findClub.value)
    }
} catch (error) {
  console.log(error)
}
return clubValue
}

