import { createNotificationDto } from "../dtos";

import { NotificationEntity } from "../entities";

export abstract class NotificationRepository {
  abstract create(notificationData: createNotificationDto): Promise<void>;
  abstract getUserNotifications(user_id: number): Promise<NotificationEntity[]>;
  abstract readNotification(id: number): Promise<void>;
  abstract readAllNotifications(user_id: number): Promise<void>;
}
