import { OrderStatus } from '@prisma/client';
import { Admin, Kafka } from 'kafkajs';

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function areTopicsReady(
  admin: Admin,
  expectedTopics: string[],
): Promise<boolean> {
  const existing = await admin.listTopics();

  const missing = expectedTopics.filter((t) => !existing.includes(t));
  if (missing.length > 0) return false;

  return true;
}

export async function ensureKafkaTopics() {
  const kafka = new Kafka({ brokers: ['localhost:9094'] });
  const admin = kafka.admin();
  await admin.connect();

  const baseTopics = Object.values(OrderStatus);
  const replyTopics = baseTopics.map((t) => `${t}.reply`);
  const allTopics = [...baseTopics, ...replyTopics];

  const existing = await admin.listTopics();
  const missing = allTopics.filter((t) => !existing.includes(t));

  if (missing.length > 0) {
    await admin.createTopics({
      topics: missing.map((topic) => ({
        topic,
        numPartitions: 1,
        replicationFactor: 1,
      })),
    });

    for (let i = 0; i < 5; i++) {
      const ready = await areTopicsReady(admin, allTopics);
      if (ready) break;
      await sleep(2000);
    }
  }

  await admin.disconnect();
}
