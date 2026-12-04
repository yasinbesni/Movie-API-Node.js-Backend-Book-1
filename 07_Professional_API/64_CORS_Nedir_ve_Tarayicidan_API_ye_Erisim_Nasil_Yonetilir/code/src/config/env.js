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

export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
  corsOrigin: getRequiredEnv(
    "CORS_ORIGIN",
  ),
};
