import { Response, NextFunction } from "express";

import Permission, { permissionsByRol } from "../../infraestructure/interfaces/permission";
import { CustomRequest } from "../../infraestructure/interfaces/http-interface";
import { CustomError } from "../../domain/errors/custom.error";
import { Role as RoleType } from "../../domain/entities";

export class PermissionHandler {
  static validatePermission = (permission: Permission) => {
    return (req: CustomRequest, _res: Response, next: NextFunction) => {
      const role = req.user!.role!.name;

      if (role && role in permissionsByRol) {
        const permissions = permissionsByRol[role as RoleType];

        if (permissions.includes(permission)) {
          return next();
        }

        next(CustomError.unauthorized("No tiene acceso a este recurso."));
      }
    };
  };
}
