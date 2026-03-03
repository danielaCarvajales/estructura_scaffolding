export abstract class SocketRepository {
  abstract emitUserNotifications(user_id: number): Promise<void>;
  abstract emitReadNotification(notification_id: number, user_id: number): Promise<void>;
}
