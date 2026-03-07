const sessions=new Map()
const {v4:uuidv4}=require("uuid")

function createSession(printerId){

const id=uuidv4()

sessions.set(id,{
 printerId,
 createdAt:Date.now()
})

return id
}

function getSession(id){
 return sessions.get(id)
}

module.exports={createSession,getSession}