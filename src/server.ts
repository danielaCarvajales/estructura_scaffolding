import express, { Router } from "express";
import cors from "cors";
import morgan from "morgan";
import http from "http";

import { corsAppConfig, logger, stream, envs } from "./config";

import { ErrorHandler } from "./presentation/middlewares/error.handler";

interface Options {
  port: number;
  routes: Router;
  public_path?: string;
}

export class Server {
  private readonly app = express();
  private readonly port: number;
  private readonly publicPath: string;
  private readonly routes: Router;

  public readonly server: http.Server;

  constructor(options: Options) {
    const { port, routes, public_path = "public" } = options;

    this.port = port;
    this.publicPath = public_path;
    this.routes = routes;

    this.server = http.createServer(this.app);

    this.middlewares();

    this.logErrors();
  }

  async start() {
    this.listen();
  }

  middlewares() {
    this.app.use(express.json());

    this.app.use(express.urlencoded({ extended: true }));

    this.app.use(express.static(this.publicPath));

    this.app.use(morgan(`${envs.NODE_ENV !== "production" && "dev"}`, { stream }));

    this.app.use(cors(corsAppConfig));

    this.app.use("/api/v1", this.routes);

    this.app.use("/", (_, res) => res.json({ Scaffolding: "v1.0.0" }));
  }

  logErrors() {
    this.app.use(ErrorHandler.ormErrorHandler);
    this.app.use(ErrorHandler.customErrorHandler);
    this.app.use(ErrorHandler.errorHandler);
  }

  listen() {
    this.server.listen(this.port, () => {
      logger.info(`Server running on port ${this.port}`);
    });
  }
}

export default Server;
