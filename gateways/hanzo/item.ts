import { defineOpenAICompatibleGateway } from "@chat-js/registry";

export default defineOpenAICompatibleGateway({
  id: "hanzo",
  title: "Hanzo",
  description: "Chat with Zen and other text models through Hanzo AI.",
  baseURL: "https://api.hanzo.ai/v1",
  apiKeyEnv: "HANZO_API_KEY",
  defaultModel: "zen7",
});
