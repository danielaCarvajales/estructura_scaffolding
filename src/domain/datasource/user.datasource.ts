import { UserEntity } from "../entities/user.entity";
import { UserRepository } from "../repositories/user.repository";
import { CustomError } from "../errors/custom.error";
import {
  CreateUserDto,
  GetAllUsersIndicatorsDto,
  UpdateUserDto,
  UserByFilterDto,
  UserByFilterParamsDto,
} from "../dtos/user.dto";

import User from "../../data/sequelize/models/user.model";
import Role from "../../data/sequelize/models/rol.model";
import { PaginatedResponse } from "../../infraestructure/interfaces/paginator";
import { Paginator } from "../../shared/helpers/paginator.helper";
import { FindOptions, literal, Op } from "sequelize";
import { formatDate } from "../../shared/helpers/format.helper";

export class UserDataSource implements UserRepository {
  private paginator: Paginator<User>;

  constructor() {
    this.paginator = new Paginator(User);
  }

  async create(userDto: CreateUserDto, register: Boolean = false): Promise<UserEntity> {
    try {
      const user = await User.create({
        ...userDto,
        login: register ? true : false,
        photo_url: `https://api.dicebear.com/6.x/initials/svg?seed=${userDto.names} ${userDto.surnames}&backgroundColor=00897b,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1,7cb342,8e24aa,c0ca33,d81b60,e53935,f4511e,fb8c00,fdd835,ffb300,ffd5dc,ffdfbf,c0aede,d1d4f9,b6e3f4&backgroundType=solid,gradientLinear&backgroundRotation=0,360,-350,-340,-330,-320&fontFamily=Arial&fontWeight=600`,
      });

      const { ...userCreated } = UserEntity.fromObject(user);

      return await this.getByEmail(userCreated.email);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al crear el usuario.");
    }
  }

  async getOne(id: number): Promise<UserEntity> {
    try {
      const user = await User.findOne({
        attributes: ["id", "names", "surnames", "email", "date_birth", "code", "login", "password"],
        include: {
          as: "role",
          attributes: ["id", "name", "description"],
          model: Role,
        },
        where: { id },
      });

      if (!user) throw CustomError.badRequest("El Usuario no Existe");

      return UserEntity.fromObject(user);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener el usuario por su ID.");
    }
  }

  async getByEmail(email: string): Promise<UserEntity> {
    try {
      const user = await User.findOne({
        attributes: [
          "id",
          "names",
          "surnames",
          "email",
          ["date_birth", "birthdate"],
          "password",
          "photo_url",
        ],
        include: {
          as: "role",
          attributes: ["id", "name", "description"],
          model: Role,
        },
        where: { email },
      });

      if (!user) throw CustomError.badRequest("El Usuario no Existe");

      return UserEntity.fromObject(user);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener el usuario por su correo.");
    }
  }

  async getAll(params: UserByFilterParamsDto): Promise<PaginatedResponse<UserByFilterDto>> {
    try {
      const where = { names: {}, birthdate: {}, roles: {} };

      switch (params.filter) {
        case "names":
          where.names = {
            [Op.or]: [
              { names: { [Op.iLike]: `%${params.query}%` } },
              { surnames: { [Op.iLike]: `%${params.query}%` } },
              literal(`CONCAT(names, ' ', surnames) ILIKE '%${params.query}%'`),
            ],
          };
          break;
        case "birthdate":
          where.birthdate = {
            date_birth: {
              [Op.between]: [`${params.query}T00:00:00.000Z`, `${params.query}T23:59:59.999Z`],
            },
          };
          break;
        case "roles":
          where.roles = { id: +params.query };
          break;
        case "any":
          break;
        default:
          throw CustomError.badRequest("Filtro de búsqueda no válido.");
      }

      const options: FindOptions = {
        attributes: ["id", "names", "surnames", "email", "date_birth", "active"],
        where: {
          ...(params.filter === "names" && where.names),
          ...(params.filter === "birthdate" && where.birthdate),
        },
        include: {
          as: "role",
          required: params.filter === "roles",
          where: {
            ...(params.filter === "roles" && where.roles),
          },
          attributes: ["id", "name"],
          model: Role,
        },
        order: [["id", "DESC"]],
      };

      const PaginatedResponse = await this.paginator.paginate({
        options,
        currentPage: params.page,
        limitTo: params.limit,
      });

      const response = PaginatedResponse.data.map((u) => {
        const user = UserEntity.fromObject(u);
        return {
          id: user.id,
          names: `${user.names} ${user.surnames}` || " ",
          birthdate: formatDate(user.date_birth?.toISOString() || " "),
          email: user.email || " ",
          role: user.role?.name || " ",
        };
      });

      return { ...PaginatedResponse, data: response };
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener los usuarios.");
    }
  }

  async getAllIndicators(params: UserByFilterParamsDto): Promise<GetAllUsersIndicatorsDto> {
    try {
      const where = { names: {}, birthdate: {}, roles: {} };

      switch (params.filter) {
        case "names":
          where.names = {
            [Op.or]: [
              { names: { [Op.iLike]: `%${params.query}%` } },
              { surnames: { [Op.iLike]: `%${params.query}%` } },
              literal(`CONCAT(names, ' ', surnames) ILIKE '%${params.query}%'`),
            ],
          };
          break;
        case "birthdate":
          where.birthdate = { date_birth: params.query };
          break;
        case "roles":
          where.roles = { id: +params.query };
          break;
      }

      const users = await User.findAll({
        attributes: ["id", "active"],
        where:
          params.filter === "names" || params.filter === "birthdate" ? where[params.filter] : {},
        include: {
          as: "role",
          required: params.filter === "roles",
          where: params.filter === "roles" ? where.roles : {},
          attributes: ["id"],
          model: Role,
        },
      });

      return {
        totalUsers: users.length,
        activeUsers: users.filter((u) => u.active).length,
        inactiveUsers: users.filter((u) => !u.active).length,
      };
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener los indicadores de los usuarios.");
    }
  }

  async update(id: number, change: UpdateUserDto): Promise<UserEntity> {
    try {
      await User.update(change, { where: { id } });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al actualizar el usuario.");
    }

    const user = await this.getOne(id);

    return user;
  }

  async delete(id: number): Promise<number> {
    try {
      return await User.destroy({ where: { id } });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al eliminar el usuario.");
    }
  }

  async changeUserStatus(id: number, status: boolean): Promise<void> {
    try {
      await User.update({ active: status }, { where: { id } });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al cambiar el estado del usuario.");
    }
  }
}
