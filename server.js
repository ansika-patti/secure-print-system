const express = require("express")
const fs = require("fs")
const QRCode = require("qrcode")
const { v4: uuidv4 } = require("uuid")

const app = express()

app.use(express.json())
app.use(express.static("public"))

let printers = {}
let jobCounter = 1

if(fs.existsSync("printerMap.json")){
 printers = JSON.parse(fs.readFileSync("printerMap.json"))
}

const jobs = new Map()

/* REGISTER PRINTER */

app.post("/registerPrinter", async (req,res)=>{

const {shop,printerId,printerName,rate} = req.body

printers[printerId] = {
 shop,
 printerName,
 ratePerPage:Number(rate)
}

fs.writeFileSync(
 "printerMap.json",
 JSON.stringify(printers,null,2)
)

const url =
"https://submedian-unbribably-gena.ngrok-free.dev/index.html?printer="+printerId

await QRCode.toFile(
 "public/qrcodes/"+printerId+".png",
 url
)

res.json({
 qr:"/qrcodes/"+printerId+".png"
})

})

/* GET PRINTER */

app.get("/printer/:id",(req,res)=>{
res.json(printers[req.params.id])
})

/* CREATE SESSION */

app.get("/session/:printerId",(req,res)=>{
res.json({sessionId:uuidv4()})
})

/* PRINT REQUEST */

app.post("/print/:sessionId",(req,res)=>{

const {printerId,pages} = req.body

const printer = printers[printerId]

const jobId = uuidv4()

const token = "P" + String(jobCounter++).padStart(3,"0")

const cost = pages * printer.ratePerPage

jobs.set(jobId,{
token,
printerId,
pages,
cost,
status:"PENDING"
})

res.json({
jobId,
token,
status:"PENDING"
})

})

/* CHECK STATUS */

app.get("/status/:jobId",(req,res)=>{

const job = jobs.get(req.params.jobId)

res.json(job)

})

/* SHOPKEEPER JOBS */

app.get("/shopkeeper/jobs/:printerId",(req,res)=>{

const printerId = req.params.printerId

const result = []

jobs.forEach((job,id)=>{
 if(job.printerId === printerId && job.status==="PENDING"){
  result.push({jobId:id,...job})
 }
})

res.json(result)

})

/* APPROVE */

app.post("/shopkeeper/approve/:jobId",(req,res)=>{

const job = jobs.get(req.params.jobId)

if(job) job.status="APPROVED"

res.send("Approved")

})

/* DENY */

app.post("/shopkeeper/deny/:jobId",(req,res)=>{

const job = jobs.get(req.params.jobId)

if(job) job.status="DENIED"

res.send("Denied")

})

app.listen(3000,()=>{
console.log("Server running on port 3000")
})