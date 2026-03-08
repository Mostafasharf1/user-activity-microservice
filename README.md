# User Activity Microservice

A simple event-driven microservice built with Node.js, Kafka, and MongoDB.

## Tech Stack

- Node.js
- Express.js
- Apache Kafka
- MongoDB
- Docker

## Architecture

Client → API → Kafka → Consumer → MongoDB

## API Endpoints

### Send Activity

POST /activity

Body:
{
  "userId": "1",
  "action": "login"
}

### Get Logs

GET /logs?page=1&limit=5

## Run with Docker

docker compose up --build
