import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
let client;
let clientPromise;

if (!uri) throw new Error("Please add your Mongo URI to .env.local");

if (process.env.NODE_ENV === "development") {
  // Prevent multiple connections in dev
  if (!global._mongoClient) {
    client = new MongoClient(uri);
    global._mongoClient = client;
    clientPromise = client.connect();
  } else {
    clientPromise = global._mongoClient.connect();
  }
} else {
  // In production, create a new client every time
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default clientPromise;
