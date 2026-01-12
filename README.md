# RabbitMQ Lab

Simple RabbitMQ publisher using Node.js.

## Setup

```bash
npm install
```

Configure `.env` with your RabbitMQ credentials:

```env
RMQ_HOST=localhost
RMQ_PORT=5672
RMQ_USER=admin
RMQ_PASSWORD=1234
RMQ_VHOST=
```

## Files

- **publisher.js** - Main publisher script
- **config.js** - Configuration file for RabbitMQ connection and settings

## Usage

```bash
node publisher.js
```

## Configuration

Edit [config.js](config.js) to customize:

- Exchange name and type
- Queue name
- Routing key
- RabbitMQ connection settings

```

```
