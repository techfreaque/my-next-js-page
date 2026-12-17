import { z } from "zod";

const chatEnvSchema = z.object({
  UNBOTTLED_API_KEY: z.string().trim().optional(),
  UNBOTTLED_API_BASE_URL: z
    .url({ protocol: /^https?$/ })
    .default("https://unbottled.ai/api/v1"),
  UNBOTTLED_MODEL: z.string().trim().min(1).default("deepseek-v4.1-flash-1214"),
});

export type ChatEnv = z.infer<typeof chatEnvSchema>;

/** Read at call time so a container restart with a new key needs no rebuild. */
export function readChatEnv(): ChatEnv {
  const parsed = chatEnvSchema.safeParse({
    UNBOTTLED_API_KEY: process.env.UNBOTTLED_API_KEY || undefined,
    UNBOTTLED_API_BASE_URL: process.env.UNBOTTLED_API_BASE_URL || undefined,
    UNBOTTLED_MODEL: process.env.UNBOTTLED_MODEL || undefined,
  });
  return parsed.success ? parsed.data : chatEnvSchema.parse({});
}
