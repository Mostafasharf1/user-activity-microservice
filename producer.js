const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "activity-app",
    brokers: ["localhost:9092"]
});

const producer = kafka.producer();

const connectProducer = async () => {
    await producer.connect();
    console.log("Kafka Producer Connected");
};

const sendMessage = async (message) => {
    await producer.send({
        topic: "activity-topic",
        messages: [
            { value: JSON.stringify(message) }
        ]
    });
};

module.exports = { connectProducer, sendMessage };