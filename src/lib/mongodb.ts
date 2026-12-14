import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

export async function getMongoDatabase() {
  const uri = process.env.MONGODB_URI;
  const databaseName = process.env.MONGODB_DB || "dk_solarenergy";

  if (!uri || !databaseName) {
    throw new Error("MONGODB_URI and MONGODB_DB must be configured.");
  }

  if (!globalForMongo.mongoClientPromise) {
    const connection = new MongoClient(uri).connect();
    globalForMongo.mongoClientPromise = connection.catch((error: unknown) => {
      globalForMongo.mongoClientPromise = undefined;
      throw error;
    });
  }

  const client = await globalForMongo.mongoClientPromise;
  return client.db(databaseName);
}
