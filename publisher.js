const amqp = require("amqplib");
const config = require("./config");

const EXCHANGE_NAME = "labs_exchange";
const QUEUE_NAME = "app_queue";
const ROUTING_KEY = "routing.1";

function buildRmqUrl() {
  return `amqp://${config.RMQ_USER}:${config.RMQ_PASSWORD}@${config.RMQ_HOST}:${
    config.RMQ_PORT
  }${config.RMQ_VHOST ? "/" + config.RMQ_VHOST : ""}`;
}

async function createChannel() {
  const connection = await amqp.connect(buildRmqUrl());
  const channel = await connection.createChannel();
  return { connection, channel };
}

async function publish(
  channel,
  message,
  exchange = EXCHANGE_NAME,
  routingKey = ROUTING_KEY
) {
  const buffer = Buffer.from(JSON.stringify(message));
  return channel.publish(exchange, routingKey, buffer, {
    persistent: true,
    contentType: "application/json",
  });
}

async function setupExchange(
  channel,
  exchange = EXCHANGE_NAME,
  type = "direct"
) {
  return channel.assertExchange(exchange, type, { durable: true });
}

async function setupQueue(channel, queue = QUEUE_NAME) {
  return channel.assertQueue(queue, { durable: true });
}

async function bindQueue(
  channel,
  queue = QUEUE_NAME,
  exchange = EXCHANGE_NAME,
  routingKey = ROUTING_KEY
) {
  return channel.bindQueue(queue, exchange, routingKey);
}

async function run() {
  const { connection, channel } = await createChannel();

  try {
    await setupExchange(channel);
    await setupQueue(channel);
    await bindQueue(channel);

    const message = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      data: "Hello RabbitMQ!",
    };

    await publish(channel, message);
    console.log("✓ Message published:", message);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await channel.close();
    await connection.close();
  }
}

run();
