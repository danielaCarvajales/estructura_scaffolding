/* eslint-disable @typescript-eslint/no-explicit-any */

export interface NotificationEntityAttributes {
  id: number;
  title: string;
  message: string;
  is_read: boolean;
  user_id: number;
}

export class NotificationEntity {
  constructor(
    public id: number,
    public title: string,
    public message: string,
    public is_read: boolean
  ) {}

  static fromObject(object: { [key: string]: any }): NotificationEntity {
    const { id, title, message, is_read } = object;

    return new NotificationEntity(id, title, message, is_read);
  }
}
