import Fastify from "fastify";
import { AgentRegistry } from "@conwayhub/registry";

import { healthRoutes } from "./routes/health.js";
import { registryRoutes } from "./routes/registry.js";

const app = Fastify({ logger: true });
const registry = new AgentRegistry();

app.register(healthRoutes);
app.register(registryRoutes, { registry });

const port = Number(process.env.PORT || 3000);
app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
