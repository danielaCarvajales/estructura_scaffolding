import Notification from "../models/notification.model";

class NotificationHook {
  static async deleteReadNotifications(notification: Notification) {
    if (notification.is_read) {
      await Notification.destroy();
    }
  }

  static register() {
    Notification.addHook("afterUpdate", NotificationHook.deleteReadNotifications);
  }
}

export default NotificationHook;
