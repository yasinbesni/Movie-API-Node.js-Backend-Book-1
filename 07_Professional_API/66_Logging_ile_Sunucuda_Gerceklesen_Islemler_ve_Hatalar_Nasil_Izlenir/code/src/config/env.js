import "dotenv/config";

const getRequiredEnv = (name) => {
  const value = process.env[name];

  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    throw new Error(
      `${name} environment variable zorunludur.`,
    );
  }

  return value;
};

const parsePort = (value) => {
  const port = Number(value ?? 3000);

  if (
    !Number.isSafeInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error(
      "PORT 1 ile 65535 arasında tam sayı olmalıdır.",
    );
  }

  return port;
};

const getPositiveIntegerEnv = (
  name,
  max = Number.MAX_SAFE_INTEGER,
) => {
  const value = getRequiredEnv(name);
  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number <= 0 ||
    number > max
  ) {
    throw new Error(
      `${name} 1 ile ${max} arasında tam sayı olmalıdır.`,
    );
  }

  return number;
};

const LOG_LEVELS = [
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
  "silent",
];

const parseLogLevel = (value) => {
  const logLevel =
    (value ?? "info")
      .trim()
      .toLowerCase();

  if (!LOG_LEVELS.includes(logLevel)) {
    throw new Error(
      "LOG_LEVEL geçerli bir log seviyesi olmalıdır.",
    );
  }

  return logLevel;
};

export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
  corsOrigin: getRequiredEnv("CORS_ORIGIN"),
  rateLimitWindowMs: getPositiveIntegerEnv(
    "RATE_LIMIT_WINDOW_MS",
    2147483647,
  ),
  rateLimitLimit: getPositiveIntegerEnv(
    "RATE_LIMIT_LIMIT",
  ),
  logLevel: parseLogLevel(
    process.env.LOG_LEVEL,
  ),
};
