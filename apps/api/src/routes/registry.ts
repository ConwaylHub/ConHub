import { FastifyPluginAsync } from "fastify";
import { AgentRegistry } from "@conwayhub/registry";
import { AgentManifest } from "@conwayhub/core";

type Opts = { registry: AgentRegistry };

export const registryRoutes: FastifyPluginAsync<Opts> = async (app, opts) => {
  app.post("/registry/register", async (req) => {
    const manifest = req.body as AgentManifest;
    return opts.registry.register(manifest);
  });

  app.get("/registry/list", async () => opts.registry.list());
};
