require("dotenv").config();

module.exports = {
  RMQ_HOST: process.env.RMQ_HOST || "localhost",
  RMQ_PORT: process.env.RMQ_PORT || 5672,
  RMQ_USER: process.env.RMQ_USER || "admin",
  RMQ_PASSWORD: process.env.RMQ_PASSWORD || "1234",
  RMQ_VHOST: process.env.RMQ_VHOST || "",
};
