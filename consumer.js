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

async function consume(channel, queue = QUEUE_NAME, callback) {
  return channel.consume(queue, (msg) => {
    if (msg) {
      const content = msg.content.toString();
      const data = JSON.parse(content);
      console.log("✓ Message received:", data);

      if (callback) {
        callback(data);
      }

      channel.ack(msg);
    }
  });
}

async function run() {
  const { connection, channel } = await createChannel();

  try {
    await setupExchange(channel);
    await setupQueue(channel);
    await bindQueue(channel);

    console.log(`Listening on queue: ${QUEUE_NAME}...`);

    await consume(channel, QUEUE_NAME, (message) => {
      console.log("Message data:", message.data);
    });
  } catch (error) {
    console.error("Error:", error.message);
  }
}

run();
