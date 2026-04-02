import pino from "pino";

const usePretty =
  process.env["NODE_ENV"] !== "production" &&
  !process.env["ELECTRON_RUN_AS_NODE"] &&
  !process.env["AGENT_NO_PRETTY"];

export const logger = pino({
  level: process.env["LOG_LEVEL"] ?? "info",
  ...(usePretty
    ? {
        transport: {
          target: "pino-pretty",
          options: { colorize: true, translateTime: "HH:MM:ss" },
        },
      }
    : {}),
});

export function agentLogger(agentId: string) {
  return logger.child({ agent: agentId });
}
