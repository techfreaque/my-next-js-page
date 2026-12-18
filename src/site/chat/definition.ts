import { z } from "zod";

import { createSlimEndpoint } from "next-vibe/core/definition/slim-endpoint";
import { EndpointErrorTypes } from "next-vibe/core/definition/enums";

import { scopedTranslation } from "../i18n";
import { CHAT_ENDPOINT, chatRequestSchema } from "./schema";

const POST = createSlimEndpoint({
  scopedTranslation,
  method: CHAT_ENDPOINT.method,
  path: CHAT_ENDPOINT.path,
  title: "chat.endpoint.title",
  description: "chat.endpoint.description",
  tags: ["chat.endpoint.tag"],
  requestSchema: chatRequestSchema,
  // NDJSON chat events (see stream-protocol.ts), one per line.
  responseSchema: z.string(),
  streaming: true,
  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "chat.endpoint.errorTypes.validation.title",
      description: "chat.endpoint.errorTypes.validation.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "chat.endpoint.errorTypes.network.title",
      description: "chat.endpoint.errorTypes.network.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "chat.endpoint.errorTypes.unauthorized.title",
      description: "chat.endpoint.errorTypes.unauthorized.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "chat.endpoint.errorTypes.forbidden.title",
      description: "chat.endpoint.errorTypes.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "chat.endpoint.errorTypes.notFound.title",
      description: "chat.endpoint.errorTypes.notFound.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "chat.endpoint.errorTypes.server.title",
      description: "chat.endpoint.errorTypes.server.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "chat.endpoint.errorTypes.unknown.title",
      description: "chat.endpoint.errorTypes.unknown.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "chat.endpoint.errorTypes.unsaved.title",
      description: "chat.endpoint.errorTypes.unsaved.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "chat.endpoint.errorTypes.conflict.title",
      description: "chat.endpoint.errorTypes.conflict.description",
    },
  },
  successTypes: {
    title: "chat.endpoint.success.title",
    description: "chat.endpoint.success.description",
  },
  examples: {
    requests: {
      default: {
        messages: [{ role: "user", content: "What do you do at pcvisit?" }],
      },
      followUp: {
        messages: [
          { role: "user", content: "What is next-vibe?" },
          {
            role: "assistant",
            content:
              "An open source TypeScript framework: one endpoint definition becomes a web page, CLI command, MCP tool and more.",
          },
          { role: "user", content: "Is this site built with it?" },
        ],
      },
    },
    responses: {
      default:
        "I make pcvisit AI ready: one CLI and MCP server for the dev tooling, the website on next-vibe and a dev dashboard.",
    },
  },
});

const chatEndpoints = { POST } as const;
export default chatEndpoints;

export type {
  ChatMessage,
  ChatRequestInput,
  ChatRequestOutput,
} from "./schema";
