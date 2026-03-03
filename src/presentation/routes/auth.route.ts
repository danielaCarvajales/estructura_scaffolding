import { Router } from "express";

import { AdapterRoute } from "../../infraestructure/adapters/express-adapter";

import {
  changePasswordSchema,
  loginSchema,
  recoveryPassSchema,
  resetPasswordSchema,
  sendOTPSchema,
  validateCodeSchema,
  verifyOTPRecoveryPasswordSchema,
  verifyOTPRegisterSchema,
} from "../../domain/schemas/auth.schema";

import {
  makeChangePasswordController,
  makeLoginUserController,
  makeLoginWithGoogleController,
  makeLogOutUserController,
  makeRecoveryPasswordController,
  makeRefreshTokenController,
  makeResetPasswordController,
  makeSendOTPController,
  makeValidateCodeController,
  makeVerifyOTPController,
  makeVerifyOTPRegisterController,
} from "../../infraestructure/factory";
import { AuthHandler } from "../middlewares/auth.handler";
import { PermissionHandler } from "../middlewares/permissions.handler";
import Permission from "../../infraestructure/interfaces/permission";

export class AuthRoutes {
  static get routes(): Router {
    const router = Router();

    router.post("/logout", AuthHandler.checkToken, AdapterRoute(makeLogOutUserController()));

    router.post("/login", loginSchema.validate, AdapterRoute(makeLoginUserController()));

    router.post("/login/google", AdapterRoute(makeLoginWithGoogleController()));

    router.post(
      "/validate-code",
      validateCodeSchema.validate,
      AdapterRoute(makeValidateCodeController())
    );

    router.post(
      "/recovery/password",
      recoveryPassSchema.validate,
      AdapterRoute(makeRecoveryPasswordController())
    );

    router.post(
      "/change/password",
      AuthHandler.checkToken,
      PermissionHandler.validatePermission(Permission.UPDATE_PASSWORD),
      changePasswordSchema.validate,
      AdapterRoute(makeChangePasswordController())
    );

    router.post("/refresh-token", AdapterRoute(makeRefreshTokenController()));

    router.post("/otp/send", sendOTPSchema.validate, AdapterRoute(makeSendOTPController()));

    router.post(
      "/otp/verify/recovery/password",
      verifyOTPRecoveryPasswordSchema.validate,
      AdapterRoute(makeVerifyOTPController())
    );

    router.post(
      "/otp/verify/register",
      verifyOTPRegisterSchema.validate,
      AdapterRoute(makeVerifyOTPRegisterController())
    );

    router.post(
      "/reset/password",
      AuthHandler.checkTokenRecovery,
      resetPasswordSchema.validate,
      AdapterRoute(makeResetPasswordController())
    );

    return router;
  }
}
