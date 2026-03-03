import { Router } from "express";

import { AdapterRoute } from "../../infraestructure/adapters/express-adapter";
import { getIdSchema } from "../../domain/schemas/role.schema";
import { createRoleSchema, updateRoleSchema } from "../../domain/schemas/role.schema";

import {
  makeCreateRoleController,
  makeDeleteRoleController,
  makeDetailRoleController,
  makeGetRolesController,
  makeUpdateRoleController,
} from "../../infraestructure/factory";
import { AuthHandler } from "../middlewares/auth.handler";
import { PermissionHandler } from "../middlewares/permissions.handler";
import Permission from "../../infraestructure/interfaces/permission";

export class RoleRoutes {
  static get routes(): Router {
    const router = Router();

    router.get(
      "/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.GET_ROLE),
      getIdSchema.validate,
      AdapterRoute(makeDetailRoleController())
    );

    router.get(
      "/",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.GET_ROLES),
      AdapterRoute(makeGetRolesController())
    );

    router.delete(
      "/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.DELETE_ROLE),
      getIdSchema.validate,
      AdapterRoute(makeDeleteRoleController())
    );

    router.post(
      "/",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.CREATE_ROLE),
      createRoleSchema.validate,
      AdapterRoute(makeCreateRoleController())
    );

    router.put(
      "/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.UPDATE_ROLE),
      updateRoleSchema.validate,
      AdapterRoute(makeUpdateRoleController())
    );

    return router;
  }
}
