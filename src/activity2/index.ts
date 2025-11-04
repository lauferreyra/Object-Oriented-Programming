import { EmailNotification, SmsNotification, PushNotification } from './Notification';
import { NotificationService } from './NotificationService';

const notifications = [
  new EmailNotification('lautaro_ferreyra@itrsa.com.ar', 'Registrado correctamente!'),
  new SmsNotification('+5492210123456', 'Pin 1234, valido por 30min'),
  new PushNotification('Lautaro', 'Nueva notificacion'),
];

const service = new NotificationService();
service.sendBatch(notifications);
