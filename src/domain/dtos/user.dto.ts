export type UserByFilter = "roles" | "names" | "birthdate" | "any";

export class CreateUserDto {
  private constructor(
    public readonly names: string,
    public readonly surnames: string,
    public readonly email: string,
    public readonly password: string,
    public readonly role_id: number,
    public readonly privacyPolicies?: boolean,
    public readonly termsAndConditions?: boolean
  ) {}
}

export class UpdateUserDto {
  constructor(
    public readonly names?: string,
    public readonly surnames?: string,
    public readonly email?: string,
    public readonly password?: string,
    public readonly date_birth?: Date,
    public readonly last_login?: Date,
    public readonly role_id?: number,
    public readonly login?: boolean,
    public readonly photo_url?: string
  ) {}
}

export class UserByFilterParamsDto {
  private constructor(
    public readonly page: number,
    public readonly limit: number,
    public readonly query: string,
    public readonly filter: UserByFilter
  ) {}
}

export class UserByFilterDto {
  private constructor(
    public readonly id: number,
    public readonly names: string,
    public readonly birthdate: string,
    public readonly email: string,
    public readonly role: string
  ) {}
}

export class GetAllUsersIndicatorsDto {
  private constructor(
    public readonly totalUsers: number,
    public readonly activeUsers: number,
    public readonly inactiveUsers: number
  ) {}
}
