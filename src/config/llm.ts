import { createOllamaChatProvider } from "@future-agi/omega-core";

export const chat = createOllamaChatProvider({
  baseUrl: "http://localhost:11434",
  model: "gemma4:12b",
  numCtx: 16384,
  options: {
    temperature: 0
  }
});

export const chat = createOllamaChatProvider({
  baseUrl: "http://localhost:11434",
  model: "gemma4:12b",
  numCtx: 16384,
  options: {
    temperature: 0
  }
});