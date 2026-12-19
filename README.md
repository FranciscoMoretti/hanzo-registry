# Hanzo gateway for ChatJS

Create a [ChatJS](https://www.chatjs.dev/) app that uses [Hanzo AI](https://docs.hanzo.ai/docs/models/) for chat. This community reference defaults to `zen7` and works with Chat and Board.

## Create an app

Use Bun and Node.js 24. Pick one command. You can install the gateway without a Hanzo account.

**Chat**

```sh
bunx chat-js@1.0.0-beta.15 create hanzo-chat --yes --gateway https://github.com/FranciscoMoretti/hanzo-registry/releases/download/v0.1.0/hanzo-gateway.json
```

**Board**

```sh
bunx chat-js@1.0.0-beta.15 create hanzo-board --yes --app board --gateway https://github.com/FranciscoMoretti/hanzo-registry/releases/download/v0.1.0/hanzo-gateway.json
```

To browse the gateway in [ChatJS Create](https://www.chatjs.dev/create?tab=agent), choose **Registries → Add registry** and paste the URL of the [registry index](https://github.com/FranciscoMoretti/hanzo-registry/releases/download/v0.1.0/registry.json).

## Check the installation without credits

Run this from the generated app. It reads Hanzo’s public catalog without sending a key or requesting inference. The output should include `hanzo zen7`.

```sh
bun -e '
  import { Gateway } from "./chatjs/providers/gateway";
  const gateway = new Gateway({
    env: { HANZO_API_KEY: "catalog-only" },
    fetch: (url) => fetch(url),
  });
  const models = await gateway.fetchModels();
  const zen = models.find((model) => model.id === "zen7");
  if (!zen) throw new Error("zen7 is missing from the catalog");
  console.log(gateway.type, zen.id, models.length, "chat models");
'
```

## Send a message

Set `HANZO_API_KEY` in the generated app’s `.env.local` using a [Hanzo API key](https://platform.hanzo.ai/api-keys). Keep it on the server. Follow the [ChatJS quickstart](https://www.chatjs.dev/docs/quickstart) to configure the remaining services and start the app. Send a message in Chat or mention the agent in a Board thread. Inference can consume credits.

## Adapt the gateway

- [item.ts](gateways/hanzo/item.ts) sets the endpoint, environment variable name and default model using `defineOpenAICompatibleGateway`.
- [models.ts](gateways/hanzo/src/gateway/models.ts) selects Chat Completions models with text output from [Hanzo’s catalog](https://api.hanzo.ai/v1/models). It preserves model IDs and maps pricing, limits and capability flags when present. Image and video generation are disabled.

From the registry root, run

```sh
bun install --frozen-lockfile
bun run check
bun run build
bunx chat-js create local-chat --yes --gateway ./public/r/hanzo-gateway.json
```

Run `bun run test:types` and `bun run lint` inside the generated app. To [publish your own registry](https://www.chatjs.dev/docs/registry/publish), release `public/r/hanzo-gateway.json` and `public/r/registry.json` together. Change the example URLs to point at your release.
