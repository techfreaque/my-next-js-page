import { slimEndpointHandler } from "next-vibe/core/route/slim-handler";

import definitions from "./definition";
import { streamChatAnswer } from "./repository";

export const POST = slimEndpointHandler(
  definitions.POST,
  ({ data, locale, t, clientIp, request }) =>
    streamChatAnswer({ data, locale, t, clientIp, signal: request.signal }),
);
