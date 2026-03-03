import { Router } from "express";

import { AdapterRoute } from "../../infraestructure/adapters/express-adapter";
import {
  byFilterSchema,
  changeStatusSchema,
  createUserSchema,
  getIdSchema,
} from "../../domain/schemas/user.schema";

import {
  makeChangeUserStatus,
  makeCreateUserBackOfficeController,
  makeDeleteUserController,
  makeGetUserController,
  makeGetUsersController,
  makeRegisterUserController,
  makeUpdateUserController,
} from "../../infraestructure/factory";

import { registerUserSchema, updateUserSchema } from "../../domain/schemas/user.schema";
import { AuthHandler } from "../middlewares/auth.handler";
import { PermissionHandler } from "../middlewares/permissions.handler";
import Permission from "../../infraestructure/interfaces/permission";

export class UserRoutes {
  static get routes(): Router {
    const router = Router();

    router.get(
      "/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.GET_USER),
      getIdSchema.validate,
      AdapterRoute(makeGetUserController())
    );

    router.get(
      "/",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.GET_USERS),
      byFilterSchema.validate,
      AdapterRoute(makeGetUsersController())
    );

    router.post(
      "/register",
      registerUserSchema.validate,
      AdapterRoute(makeRegisterUserController())
    );

    router.post(
      "/create",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.CREATE_USER),
      createUserSchema.validate,
      AdapterRoute(makeCreateUserBackOfficeController())
    );

    router.put(
      "/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.UPDATE_USER),
      updateUserSchema.validate,
      AdapterRoute(makeUpdateUserController())
    );

    router.patch(
      "/change/status/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.CHANGE_USER_STATUS),
      changeStatusSchema.validate,
      AdapterRoute(makeChangeUserStatus())
    );

    router.delete(
      "/:id",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.DELETE_USER),
      getIdSchema.validate,
      AdapterRoute(makeDeleteUserController())
    );

    return router;
  }
}
