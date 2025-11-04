export abstract class Notification {
  constructor(public recipient: string, public message: string) {}
  abstract send(): void;
}

export class EmailNotification extends Notification {
  send(): void {
    console.log(`Enviando Email a ${this.recipient}: ${this.message}`);
  }
}

export class SmsNotification extends Notification {
  send(): void {
    console.log(`Enviando SMS a ${this.recipient}: ${this.message}`);
  }
}

export class PushNotification extends Notification {
  send(): void {
    console.log(`Enviando Notificacion a ${this.recipient}: ${this.message}`);
  }
}
