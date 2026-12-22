import { Logger } from "@christophergerardy778/common";
import { Kafka } from "kafkajs";
import "reflect-metadata";

import { startServer } from "./server/start-server.ts";

try {
  await startServer();

  const kafka = new Kafka({
    clientId: "my-app",
    brokers: ["localhost:9092"],
  });

  const producer = kafka.producer();

  await producer.connect();

  Logger.log("Server started successfully.");
} catch (error) {
  Logger.error(error as Error);
}
