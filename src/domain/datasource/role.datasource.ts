import Role from "../../data/sequelize/models/rol.model";

import { CreateRoleDto, UpdateRoleDto } from "../dtos";
import { RoleEntity } from "../entities";
import { CustomError } from "../errors/custom.error";
import { RoleRepository } from "../repositories";

export class RoleDataSource implements RoleRepository {
  async create(roleDto: CreateRoleDto): Promise<RoleEntity> {
    try {
      const role = await Role.create(roleDto);

      return RoleEntity.fromObject(role);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al crear el rol.");
    }
  }

  async getOne(id: number): Promise<RoleEntity> {
    try {
      const role = await Role.findOne({
        attributes: ["id", "name", "description"],
        where: { id },
      });

      if (!role) throw CustomError.badRequest("El Rol no Existe");

      return RoleEntity.fromObject(role);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener el Rol.");
    }
  }

  async getAll(): Promise<RoleEntity[]> {
    try {
      const roles: RoleEntity[] = await Role.findAll({
        attributes: ["id", "name", "description"],
      });

      return roles.map((role) => RoleEntity.fromObject(role));
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al obtener todos los roles.");
    }
  }

  async update(id: number, change: UpdateRoleDto): Promise<RoleEntity> {
    try {
      await Role.update(change, { where: { id } });

      const role = await this.getOne(id);

      return role;
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al actualizar el rol.");
    }
  }

  async delete(id: number): Promise<number> {
    try {
      return await Role.destroy({ where: { id } });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al eliminar el rol.");
    }
  }
}
