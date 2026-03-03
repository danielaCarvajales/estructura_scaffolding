import { Server } from "socket.io";

import { SocketConfig } from "../../config";

import { NotificationDataSource } from "./notification.datasource";

import { SocketRepository } from "../../domain/repositories";

import { CustomSocket } from "../../infraestructure/interfaces/http-interface";
import { CustomError } from "../errors/custom.error";

interface ReadNotificationPayload {
  id: number;
}

export class SocketDataSource implements SocketRepository {
  private io: Server;

  constructor(private readonly notificationDataSource: NotificationDataSource) {
    this.io = SocketConfig.getInstance();
  }

  public handleConnection = (socket: CustomSocket): void => {
    if (socket.user) {
      socket.join(`notifications-user-${socket.user.id}`);

      this.emitUserNotifications(socket.user.id);

      socket.on("read-notification", this.handleReadNotification(socket));
    }
  };

  private handleReadNotification =
    ({ user }: CustomSocket) =>
    async ({ id }: ReadNotificationPayload) => {
      if (user) {
        await this.emitReadNotification(id, user.id);
      }
    };

  async emitUserNotifications(user_id: number): Promise<void> {
    try {
      const notifications = await this.notificationDataSource.getUserNotifications(user_id);

      this.io.to(`notifications-user-${user_id}`).emit("notifications", notifications);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al enviar las notificaciones al usuario.");
    }
  }

  async emitReadNotification(notification_id: number, user_id: number): Promise<void> {
    try {
      await this.notificationDataSource.readNotification(notification_id);

      const notifications = await this.notificationDataSource.getUserNotifications(user_id);

      this.io.to(`notifications-user-${user_id}`).emit("notifications", notifications);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al enviar la notificación leída al usuario.");
    }
  }
}
