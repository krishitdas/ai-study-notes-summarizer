import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const parsePort = (value) => {
  const port = Number(value);
  return Number.isInteger(port) && port > 0 ? port : 5000;
};

export const env = {
  port: parsePort(process.env.PORT),
  geminiApiKey: process.env.GEMINI_API_KEY,
  clientOrigin: process.env.CLIENT_ORIGIN,
  nodeEnv: process.env.NODE_ENV || 'development',
};
