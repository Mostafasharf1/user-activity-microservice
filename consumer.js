const { Kafka } = require("kafkajs");
const mongoose = require("mongoose");

const kafka = new Kafka({
    clientId: "activity-consumer",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({ groupId: "activity-group" });

mongoose.connect("mongodb://127.0.0.1:27017/activityDB");

const activitySchema = new mongoose.Schema({
    userId: String,
    action: String,
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const Activity = mongoose.model("Activity", activitySchema);

const runConsumer = async () => {

    await consumer.connect();
    await consumer.subscribe({ topic: "activity-topic", fromBeginning: true });

    console.log("Kafka Consumer Connected");

    await consumer.run({
        eachMessage: async ({ message }) => {

            const data = JSON.parse(message.value.toString());

            const activity = new Activity({
                userId: data.userId,
                action: data.action
            });

            await activity.save();

            console.log("Activity saved to MongoDB");

        }
    });

};

runConsumer();