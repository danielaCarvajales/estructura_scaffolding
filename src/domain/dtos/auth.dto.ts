export class SignTokenDto {
  private constructor(public readonly id: number, public readonly role_id: number) {}
}

export class DataLoginGoogle {
  private constructor(
    public readonly email: string,
    public readonly picture: string,
    public readonly name: string
  ) {}
}
