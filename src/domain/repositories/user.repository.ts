import {
  CreateUserDto,
  UpdateUserDto,
  UserByFilterDto,
  UserByFilterParamsDto,
  GetAllUsersIndicatorsDto,
} from "../dtos";

import { UserEntity } from "../entities/user.entity";
import { PaginatedResponse } from "../../infraestructure/interfaces/paginator";

export abstract class UserRepository {
  abstract create(userDto: CreateUserDto, register: Boolean): Promise<UserEntity>;
  abstract getOne(id: number): Promise<UserEntity>;
  abstract getByEmail(email: string): Promise<UserEntity>;
  abstract getAll(params: UserByFilterParamsDto): Promise<PaginatedResponse<UserByFilterDto>>;
  abstract getAllIndicators(params: UserByFilterParamsDto): Promise<GetAllUsersIndicatorsDto>;
  abstract update(id: number, change: UpdateUserDto): Promise<UserEntity>;
  abstract delete(id: number): Promise<number>;
  abstract changeUserStatus(id: number, status: boolean): Promise<void>;
}
