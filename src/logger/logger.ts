import * as winston from 'winston';
import * as path from 'path';
import 'winston-daily-rotate-file';
import { config } from '../config/environment';

// Define log formats
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json()
);

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
  winston.format.printf(({ timestamp, level, message, stack, ...metadata }) => {
    let msg = `[${timestamp}] [${level}]: ${message}`;
    if (Object.keys(metadata).length > 0 && !(metadata.service === 'automation-framework')) {
      msg += ` ${JSON.stringify(metadata)}`;
    }
    if (stack) {
      msg += `\n${stack}`;
    }
    return msg;
  })
);

const logsDirectory = path.join(process.cwd(), 'logs');

// Define transports
const transports: winston.transport[] = [
  // Colorized Console Transport
  new winston.transports.Console({
    level: config.logLevel,
    format: consoleFormat,
  }),
  // Daily Rotate File for application logs (info level and above)
  new winston.transports.DailyRotateFile({
    level: 'info',
    filename: path.join(logsDirectory, 'app-%DATE%.log'),
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d',
    format: logFormat,
  }),
  // Daily Rotate File for error logs only
  new winston.transports.DailyRotateFile({
    level: 'error',
    filename: path.join(logsDirectory, 'error-%DATE%.log'),
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '30d',
    format: logFormat,
  }),
];

/**
 * Enterprise Logger class using Winston, configured for console and rolling files.
 */
export const logger = winston.createLogger({
  level: config.logLevel,
  format: logFormat,
  defaultMeta: { service: 'automation-framework' },
  transports,
});
