import { expect, test } from "bun:test";
import { mapModel } from "../gateways/hanzo/src/gateway/models";

const model = {
  id: "provider/chat",
  name: "provider/chat",
  type: "language",
  object: "model",
  created: 0,
  owned_by: "provider",
  description: "",
  pricing: {},
  context_window: 0,
  max_tokens: 0,
} as const;

const chat = { endpoint: "/v1/chat/completions", outputs: ["text"] };

test("keeps the API ID and maps per-token prices, limits and capabilities", () => {
  const mapped = mapModel(
    {
      ...chat,
      name: "Chat",
      supports_tools: true,
      context_window: 131072,
      max_output_tokens: 4096,
      pricing: {
        prompt: "0.000001",
        completion: "0.000002",
        input_per_million: 1,
      },
    },
    model
  );
  expect(mapped).toMatchObject({
    id: model.id,
    name: "Chat",
    context_window: 131072,
    max_tokens: 4096,
    pricing: { input: "0.000001", output: "0.000002" },
    tags: ["tool-use"],
  });
});

test("keeps a minimal Zen entry and skips non-chat and non-text models", () => {
  const zen = { ...model, id: "zen7", name: "zen7" };
  expect(mapModel(chat, zen)).toMatchObject(zen);
  expect(mapModel({ ...chat, endpoint: "/v1/decisions" }, model)).toBeNull();
  expect(mapModel({ ...chat, outputs: ["image"] }, model)).toBeNull();
  expect(mapModel({ ...chat, outputs: "text" }, model)).toBeNull();
});
