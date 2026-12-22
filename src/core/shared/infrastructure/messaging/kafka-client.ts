import { Kafka } from "kafkajs";

export class KafkaClient {
  private readonly client: Kafka;

  constructor(clientId: string, brokers: string[]) {
    this.client = new Kafka({
      clientId,
      brokers,
    });
  }
}
