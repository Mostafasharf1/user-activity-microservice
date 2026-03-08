const { connectProducer, sendMessage } = require("./producer");

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is working");
});


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/activityDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});


// Schema
const activitySchema = new mongoose.Schema({
    userId: String,
    action: String,
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const Activity = mongoose.model("Activity", activitySchema);


// POST API
app.post("/activity", async (req, res) => {

    await sendMessage({
        userId: req.body.userId,
        action: req.body.action
    });

    res.json({
        message: "Activity sent to Kafka"
    });

});

// GET API
app.get("/logs", async (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.userId) {
        filter.userId = req.query.userId;
    }

    const logs = await Activity.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ timestamp: -1 });

    res.json(logs);
});

connectProducer();
app.listen(3000, () => {
    console.log("Server running on port 3000");
});