const mongoose = require("mongoose");

const userModel = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    phone: Number,
    password: {type: String, required: true},
    date: {type: Date, default: Date.now}
})

module.exports = mongoose.model("users", userModel);