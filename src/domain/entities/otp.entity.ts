export interface OTPEntityAttributes {
  id: number;
  code: string;
  email: string;
  created_at?: Date;
}

export class OTPEntity {
  constructor(
    public id: number,
    public code: string,
    public email: string,
    public created_at?: Date
  ) {}

  static fromObject(object: { [key: string]: any }): OTPEntity {
    const { id, code, email, created_at } = object;

    return new OTPEntity(id, code, email, created_at);
  }
}
