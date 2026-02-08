const express = require("express")
const Job = require("./models/job.model")
const app = express()
const cors = require("cors")
const { connectDB } = require("./db/db.connect")
require("dotenv").config()

connectDB()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin: "*",
    credentials: true,
}))


const PORT = process.env.PORT || 8000

// app.get("/", (req, res) => {
//     res.send("Hello Working")
// })

async function getAllJobs() {
    try {
        const jobs = await Job.find({})
        return jobs
    } catch (error) {
        throw error
    }
}

// get all jobs
app.get("/jobs", async (req, res) => {
    try {
        const jobs = await getAllJobs()
        res.status(200).json({ message: "Jobs fetched successfully", jobs })
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch jobs" })
    }
})

async function postJob(jobData) {
    try {
        // add checks for validating if its coming with proper data
        const job = new Job(jobData)
        await job.save()
        return job
    } catch (error) {
        throw error
    }
}

// post a job
app.post("/job", async (req, res) => {
    try {
        const { title, company, location, salary, type, description, qualifications } = req.body
        if (!title || !company || !location || !salary || !type || !description || !qualifications) {
            return res.status(400).json({ message: "All fields are required" })
        }
        if(salary < 0) {
            return res.status(400).json({ message: "Salary cannot be negative" })
        }
        if(isNaN(salary)) {
            return res.status(400).json({ message: "Salary must be a number" })
        }
        if(!['Full-time (On-site)', 'Part-time (On-site)', 'Full-time (Remote)', 'Part-time (Remote)'].includes(type)) {
            return res.status(400).json({ message: "Invalid job type" })
        }
        const job = await postJob(req.body)
        console.log("job", job)
        res.status(200).json({ message: "Job posted successfully", job })
    } catch (error) {
        console.log("Failed", error)
        res.status(500).json({ message: "Failed to post job" })
    }
})

async function getJobDetails(jobId) {
    try {
        const job = await Job.findById(jobId)
        return job
    } catch (error) {
        throw error
    }
}

// get job details by id
app.get("/job/:id", async (req, res) => {
    try {
        const job = await getJobDetails(req.params.id)
        res.status(200).json({ message: "Job details fetched successfully", job })
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch job details" })
    }
})

async function deleteJob(jobId) {
    try {
        await Job.findByIdAndDelete(jobId)
    } catch (error) {
        throw error
    }
}

// delete a job
app.delete("/job/:id", async (req, res) => {
    try {
        await deleteJob(req.params.id)
        res.status(200).json({ message: "Job deleted successfully" })        
    } catch (error) {
        res.status(500).json({ message: "Failed to delete job" })
    }
})

app.listen(PORT, () => {
    console.log("Server running on port", PORT)
})