import { FlintError } from "./error.js";
import { bounded } from "./timing.js";
import type { ResponseInfo, ServerEvent } from "./types.js";

export async function* streamEvents(body: ReadableStream<Uint8Array>, { idempotencyKey, headers }: ResponseInfo, signal?: AbortSignal): AsyncGenerator<ServerEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  let event = "";
  let id: string | undefined;
  let data: string[] = [];
  try {
    while (true) {
      const { value, done } = signal ? await bounded(() => reader.read(), signal) : await reader.read();
      if (done) return;
      text += decoder.decode(value, { stream: true });
      let end: number;
      while ((end = text.search(/[\r\n]/)) !== -1) {
        if (text[end] === "\r" && end === text.length - 1) break;
        const line = text.slice(0, end);
        text = text.slice(end + (text.slice(end, end + 2) === "\r\n" ? 2 : 1));
        if (!line) {
          if (data.length) yield { ...(id !== undefined && { id }), event: event || "message", data: JSON.parse(data.join("\n")) };
          event = "";
          data = [];
          continue;
        }
        const colon = line.indexOf(":");
        const name = colon === -1 ? line : line.slice(0, colon);
        const field = colon === -1 ? "" : line.slice(colon + 1).replace(/^ /, "");
        if (name === "event") event = field;
        if (name === "id" && !field.includes("\0")) id = field;
        if (name === "data") data.push(field);
      }
    }
  } catch {
    throw new FlintError("The event stream ended with an error.", {
      code: signal?.aborted ? "request_cancelled" : "event_stream_error", outcome: "not_applied", retry: "none", idempotencyKey, headers,
    });
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
