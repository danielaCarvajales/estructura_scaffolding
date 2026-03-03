import { body, check, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../presentation/middlewares/validator.handler";
import { DBValidator } from "../../shared/helpers/db-validator";

export class AuthSchema {
  static recoveryPass(): ValidationChain[] {
    return [
      check("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido!")
        .isEmail()
        .toLowerCase()
        .withMessage("Ingrese un correo valido!"),
    ];
  }

  static login(): ValidationChain[] {
    return [
      check("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido!")
        .isEmail()
        .toLowerCase()
        .withMessage("Ingrese un correo valido!"),
      check("password").notEmpty().trim().withMessage("Usuario o contraseña incorrectos."),
    ];
  }

  static changePassword(): ValidationChain[] {
    return [
      body("currentPassword")
        .notEmpty()
        .trim()
        .isLength({ min: 8, max: 13 })
        .withMessage("La contraseña actual debe tener entre 8 y 13 caracteres de longitud!")
        .matches(/[A-Z]/)
        .withMessage("La contraseña actual debe contener al menos una letra mayúscula!")
        .matches(/\d/)
        .withMessage("La contraseña actual debe contener al menos un número!")
        .matches(/[^A-Za-z0-9]/)
        .withMessage("La contraseña actual debe contener al menos un carácter especial!"),
      body("newPassword")
        .notEmpty()
        .trim()
        .isLength({ min: 8, max: 13 })
        .withMessage("La contraseña debe tener entre 8 y 13 caracteres de longitud!")
        .matches(/[A-Z]/)
        .withMessage("La contraseña debe contener al menos una letra mayúscula!")
        .matches(/\d/)
        .withMessage("La contraseña debe contener al menos un número!")
        .matches(/[^A-Za-z0-9]/)
        .withMessage("La contraseña debe contener al menos un carácter especial!"),
      body("confirmNewPassword")
        .notEmpty()
        .trim()
        .isLength({ min: 8, max: 13 })
        .withMessage(
          "La confirmación de la contraseña debe tener entre 8 y 13 caracteres de longitud!"
        )
        .matches(/[A-Z]/)
        .withMessage("La confirmación de la contraseña debe contener al menos una letra mayúscula!")
        .matches(/\d/)
        .withMessage("La confirmación de la contraseña debe contener al menos un número!")
        .matches(/[^A-Za-z0-9]/)
        .withMessage(
          "La confirmación de la contraseña debe contener al menos un carácter especial!"
        ),
    ];
  }

  static validateCode(): ValidationChain[] {
    return [
      check("code")
        .notEmpty()
        .withMessage("El código es requerido.")
        .trim()
        .isString()
        .withMessage("El código debe ser una cadena de texto")
        .isLength({ min: 6, max: 6 })
        .withMessage("El código debe tener como máximo 6 caracteres de longitud"),
      check("token")
        .notEmpty()
        .trim()
        .withMessage("El token es requerido!")
        .isString()
        .withMessage("El token debe ser una cadena de texto"),
    ];
  }

  static sendOTP(): ValidationChain[] {
    return [
      body("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido!")
        .isEmail()
        .withMessage("Ingrese un correo valido!"),
    ];
  }

  static verifyOTPRecoveryPassword(): ValidationChain[] {
    return [
      body("code")
        .notEmpty()
        .withMessage("El código es requerido.")
        .trim()
        .isString()
        .withMessage("El código debe ser una cadena de texto")
        .isLength({ min: 6, max: 6 })
        .withMessage("El código debe tener como máximo 6 caracteres de longitud"),
      body("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido!")
        .isEmail()
        .withMessage("Ingrese un correo valido!")
        .custom(DBValidator.userEmailExist),
    ];
  }

  static verifyOTPRegister(): ValidationChain[] {
    return [
      body("code")
        .notEmpty()
        .withMessage("El código es requerido.")
        .trim()
        .isString()
        .withMessage("El código debe ser una cadena de texto")
        .isLength({ min: 6, max: 6 })
        .withMessage("El código debe tener como máximo 6 caracteres de longitud"),
      body("email")
        .notEmpty()
        .trim()
        .withMessage("El correo es requerido!")
        .isEmail()
        .withMessage("Ingrese un correo valido!")
        .custom(DBValidator.userEmailNotExist),
    ];
  }

  static resetPassword(): ValidationChain[] {
    return [
      body("email")
        .notEmpty()
        .withMessage("El correo es requerido")
        .isString()
        .withMessage("El correo debe ser una cadena de texto")
        .isEmail()
        .withMessage("Ingrese un correo valido!")
        .custom(DBValidator.userEmailExist),
      body("newPassword")
        .notEmpty()
        .withMessage("La nueva contraseña es requerida")
        .trim()
        .isLength({ min: 8, max: 13 })
        .withMessage("La contraseña debe tener entre 8 y 13 caracteres de longitud!")
        .matches(/[A-Z]/)
        .withMessage("La contraseña debe contener al menos una letra mayúscula!")
        .matches(/\d/)
        .withMessage("La contraseña debe contener al menos un número!")
        .matches(/[^A-Za-z0-9]/)
        .withMessage("La contraseña debe contener al menos un carácter especial!"),
      body("confirmNewPassword")
        .notEmpty()
        .withMessage("La confirmación de la nueva contraseña es requerida")
        .trim()
        .isLength({ min: 8, max: 13 })
        .withMessage(
          "La confirmación de la contraseña debe tener entre 8 y 13 caracteres de longitud!"
        )
        .matches(/[A-Z]/)
        .withMessage("La confirmación de la contraseña debe contener al menos una letra mayúscula!")
        .matches(/\d/)
        .withMessage("La confirmación de la contraseña debe contener al menos un número!")
        .matches(/[^A-Za-z0-9]/)
        .withMessage(
          "La confirmación de la contraseña debe contener al menos un carácter especial!"
        ),
    ];
  }
}

export const recoveryPassSchema = new ValidatorMiddleware(AuthSchema.recoveryPass());
export const changePasswordSchema = new ValidatorMiddleware(AuthSchema.changePassword());
export const loginSchema = new ValidatorMiddleware(AuthSchema.login());
export const validateCodeSchema = new ValidatorMiddleware(AuthSchema.validateCode());
export const sendOTPSchema = new ValidatorMiddleware(AuthSchema.sendOTP());
export const verifyOTPRecoveryPasswordSchema = new ValidatorMiddleware(
  AuthSchema.verifyOTPRecoveryPassword()
);
export const verifyOTPRegisterSchema = new ValidatorMiddleware(AuthSchema.verifyOTPRegister());
export const resetPasswordSchema = new ValidatorMiddleware(AuthSchema.resetPassword());
