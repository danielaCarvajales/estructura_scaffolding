import Notification from "../../data/sequelize/models/notification.model";

import { NotificationEntity } from "../../domain/entities";
import { NotificationRepository } from "../../domain/repositories";
import { createNotificationDto } from "../../domain/dtos";

import { CustomError } from "../errors/custom.error";
import { SocketConfig } from "../../config";
import { Server } from "socket.io";

export class NotificationDataSource implements NotificationRepository {
  private io!: Server;

  constructor() {}

  private getSocketInstance(): Server {
    if (!this.io) this.io = SocketConfig.getInstance();
    return this.io;
  }

  async readNotification(id: number): Promise<void> {
    try {
      const notification = await Notification.findOne({
        attributes: ["id", "is_read"],
        where: { id },
      });

      if (!notification) {
        throw CustomError.badRequest("La notificación no existe.");
      }

      await notification.update({ is_read: true });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al marcar la notificación como leída.");
    }
  }

  async create(notificationData: createNotificationDto): Promise<void> {
    try {
      const notification = await Notification.create(notificationData);

      this.getSocketInstance()
        .to(`notifications-user-${notificationData.user_id}`)
        .emit("notifications", notification);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al crear la notificación.");
    }
  }

  async getUserNotifications(user_id: number): Promise<NotificationEntity[]> {
    try {
      const notifications = await Notification.findAll({
        attributes: ["id", "title", "message", "is_read"],
        where: { user_id },
      });

      return notifications.map(NotificationEntity.fromObject);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener las notificaciones del usuario.");
    }
  }

  async readAllNotifications(user_id: number): Promise<void> {
    try {
      await Notification.update({ is_read: true }, { where: { user_id } });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al marcar todas las notificaciones como leídas.");
    }
  }
}
