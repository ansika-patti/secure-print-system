const jobs=new Map()

function createJob(id,data){

jobs.set(id,{
 ...data,
 status:"PENDING"
})

}

function getJob(id){
 return jobs.get(id)
}

function getPendingJobs(){

return [...jobs.entries()]
.filter(([_,j])=>j.status==="PENDING")
.map(([id,j])=>({jobId:id,...j}))

}

function updateJobStatus(id,status){

const job=jobs.get(id)

if(job) job.status=status

}

module.exports={
 createJob,
 getJob,
 getPendingJobs,
 updateJobStatus
}