const mongoose = require("mongoose")

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Job title is required"]
    },
    company: {
        type: String,
        required: [true, "Company name is required"]
    },
    location: {
        type: String,
        required: [true, "Job location is required"]
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: [0, "Salary cannot be negative"],
    },
    type: {
        type: String,
        enum: ['Full-time (On-site)', 'Part-time (On-site)', 'Full-time (Remote)', 'Part-time (Remote)'],
        required: [true, "Job type is required"]
    },
    description: {
        type: String,
        required: [true, "Job description is required"]
    },
    qualifications: {
        type: String,
        required: [true, "Job qualifications is required"]
    }
})

const Job = mongoose.model("Job", jobSchema)
module.exports = Job

