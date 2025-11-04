import { Notification } from './Notification';

export class NotificationService {
  sendBatch(notifications: Notification[]): void {
    for (const n of notifications) {
      n.send();
    }
  }
}
