import { RoleEntity } from "./role.entity";

export interface BlackListedToken {
  token: string;
  exp: number;
}

export interface UserEntityAttributes {
  id: number;
  names: string;
  surnames: string;
  email: string;
  date_birth?: Date;
  role_id: number;
  code: string;
  token_black_list: BlackListedToken[];
  active: boolean;
  last_login?: Date;
  password: string;
  login?: boolean;
  photo_url?: string;
  privacy_policies?: boolean;
  terms_and_conditions?: boolean;
}

export class UserEntity {
  constructor(
    public id: number,
    public names: string,
    public surnames: string,
    public email: string,
    public date_birth: Date | null,
    public role_id: number,
    public code: string,
    public token_black_list: string[],
    public last_login: Date | null,
    public active: boolean,
    public password?: string,
    public login?: boolean,
    public photo_url?: string | null,
    public role?: RoleEntity,
    public privacy_policies?: boolean | null,
    public terms_and_conditions?: boolean | null
  ) {}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static fromObject(object: { [key: string]: any }): UserEntity {
    const {
      id,
      names,
      surnames,
      email,
      date_birth,
      role_id,
      code,
      token_black_list,
      last_login,
      active,
      password,
      login,
      photo_url,
      role,
      privacy_policies,
      terms_and_conditions,
    } = object;

    return new UserEntity(
      id,
      names,
      surnames,
      email,
      date_birth,
      role_id,
      code,
      token_black_list,
      last_login,
      active,
      password,
      login,
      photo_url,
      role,
      privacy_policies,
      terms_and_conditions
    );
  }
}
