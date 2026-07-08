import http from 'node:http';
import app from './app.js';
import { env } from './config/env.js';

const server = http.createServer(app);

server.requestTimeout = 75_000;
server.headersTimeout = 80_000;

server.listen(env.port, () => {
  console.log(`Study Notes AI server running on port ${env.port}`);
});
