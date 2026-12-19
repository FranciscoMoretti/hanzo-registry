import type { AiGatewayModel } from "@/chatjs/core/gateway/models";

export const mapModel = (
  raw: Record<string, unknown>,
  model: AiGatewayModel
): AiGatewayModel | null => {
  if (
    raw.endpoint !== "/v1/chat/completions" ||
    !Array.isArray(raw.outputs) ||
    !raw.outputs.includes("text")
  ) {
    return null;
  }

  const tags: string[] = [];
  if (raw.supports_tools === true) {
    tags.push("tool-use");
  }
  if (raw.supports_reasoning === true) {
    tags.push("reasoning");
  }
  if (raw.supports_vision === true) {
    tags.push("vision");
  }

  const pricing = { ...model.pricing };
  const rates = raw.pricing;
  if (rates !== null && typeof rates === "object") {
    if ("prompt" in rates && typeof rates.prompt === "string") {
      pricing.input = rates.prompt;
    }
    if ("completion" in rates && typeof rates.completion === "string") {
      pricing.output = rates.completion;
    }
  }

  return {
    ...model,
    name: typeof raw.name === "string" ? raw.name : model.name,
    description:
      typeof raw.description === "string" ? raw.description : model.description,
    context_window:
      typeof raw.context_window === "number"
        ? raw.context_window
        : model.context_window,
    max_tokens:
      typeof raw.max_output_tokens === "number"
        ? raw.max_output_tokens
        : model.max_tokens,
    pricing,
    tags,
  };
};
