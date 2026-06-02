import express, { type Express } from "express";
import cors from "cors";
import type { IncomingMessage, ServerResponse } from "http";
import router from "./routes";
import { logger } from "./lib/logger";

// pnpm-installed pino-http may resolve as CJS default; support both shapes
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pinoHttp: (opts: object) => express.RequestHandler = (() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mod: any = require("pino-http");
  return mod.default ?? mod;
})();

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req: IncomingMessage & { id?: unknown }) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res: ServerResponse) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
