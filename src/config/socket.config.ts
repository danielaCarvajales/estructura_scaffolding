import { Server as HttpServer } from "http";
import { Server as SocketIOServer } from "socket.io";

import { SocketDataSource, NotificationDataSource } from "../domain/datasource";
import { CustomError } from "../domain/errors/custom.error";
import { AuthHandler } from "../presentation/middlewares/auth.handler";

export class SocketConfig {
  private static io: SocketIOServer;

  public static initializeServer(httpServer: HttpServer): void {
    if (!SocketConfig.io) {
      SocketConfig.io = new SocketIOServer(httpServer, {
        cors: {
          origin: "*",
          methods: ["GET", "POST"],
          credentials: true,
        },
      });

      SocketConfig.io.use(AuthHandler.checkTokenSocket);

      const notificationDataSource = new NotificationDataSource();
      const socketHandler = new SocketDataSource(notificationDataSource);

      SocketConfig.io.on("connection", socketHandler.handleConnection);
    }
  }

  public static getInstance(): SocketIOServer {
    if (!SocketConfig.io) throw CustomError.internalServer("SocketConfig no está inicializado");
    return SocketConfig.io;
  }
}
