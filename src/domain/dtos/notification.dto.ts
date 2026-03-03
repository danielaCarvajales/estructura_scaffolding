export class createNotificationDto {
  constructor(
    public readonly title: string,
    public readonly message: string,
    public readonly user_id: number
  ) {}
}
