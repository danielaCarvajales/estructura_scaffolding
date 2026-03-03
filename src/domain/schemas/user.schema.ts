import { body, param, query, ValidationChain } from "express-validator";

import { ValidatorMiddleware } from "../../presentation/middlewares/validator.handler";

export class UserSchema {
  static register(): ValidationChain[] {
    return [
      body("names")
        .notEmpty()
        .withMessage("Los nombres son requeridos")
        .trim()
        .isString()
        .withMessage("Los nombres deben ser una cadena de texto"),
      body("surnames")
        .notEmpty()
        .withMessage("Los apellidos son requeridos")
        .trim()
        .isString()
        .withMessage("Los apellidos deben ser una cadena de texto"),
      body("email")
        .notEmpty()
        .withMessage("El correo es requerido!")
        .trim()
        .isEmail()
        .withMessage("Ingrese un correo valido!")
        .toLowerCase(),
      body("password")
        .notEmpty()
        .withMessage("La contraseña es requerida!")
        .trim()
        .isLength({ min: 8, max: 13 })
        .withMessage("La contraseña debe tener entre 8 y 13 caracteres de longitud!")
        .matches(/[A-Z]/)
        .withMessage("La contraseña debe contener al menos una letra mayúscula!")
        .matches(/\d/)
        .withMessage("La contraseña debe contener al menos un número!")
        .matches(/[^A-Za-z0-9]/)
        .withMessage("La contraseña debe contener al menos un carácter especial!"),
      body("privacyPolicies")
        .notEmpty()
        .withMessage("Las políticas de privacidad son requeridas!")
        .isBoolean()
        .withMessage("Las políticas de privacidad deben ser un valor booleano!"),
      body("termsAndConditions")
        .notEmpty()
        .withMessage("Los términos y condiciones son requeridos!")
        .isBoolean()
        .withMessage("Los términos y condiciones deben ser un valor booleano!"),
    ];
  }

  static create(): ValidationChain[] {
    return [
      body("names")
        .notEmpty()
        .withMessage("Los nombres son requeridos")
        .trim()
        .isString()
        .withMessage("Los nombres deben ser una cadena de texto"),
      body("surnames")
        .notEmpty()
        .withMessage("Los apellidos son requeridos")
        .trim()
        .isString()
        .withMessage("Los apellidos deben ser una cadena de texto"),
      body("email")
        .notEmpty()
        .withMessage("El correo es requerido!")
        .trim()
        .isEmail()
        .withMessage("Ingrese un correo valido!")
        .toLowerCase(),
    ];
  }

  static update(): ValidationChain[] {
    return [
      param("id")
        .notEmpty()
        .withMessage("El id es requerido.")
        .isNumeric()
        .withMessage("El id debe ser un valor numérico."),
      body("names")
        .notEmpty()
        .withMessage("Los nombres son requeridos")
        .trim()
        .isString()
        .withMessage("Los nombres deben ser una cadena de texto"),
      body("surnames")
        .notEmpty()
        .withMessage("Los apellidos son requeridos")
        .trim()
        .isString()
        .withMessage("Los apellidos deben ser una cadena de texto"),
    ];
  }

  static getId(): ValidationChain[] {
    return [
      param("id")
        .notEmpty()
        .withMessage("El id es requerido.")
        .isNumeric()
        .withMessage("El id debe ser un valor numérico."),
    ];
  }

  static byFilter(): ValidationChain[] {
    return [
      query("filter")
        .notEmpty()
        .withMessage("El filtro es requerido.")
        .isString()
        .withMessage("El filtro debe ser una cadena de texto.")
        .isIn(["names", "birthdate", "roles", "any"])
        .withMessage("El filtro debe ser uno de los siguientes: names, birthdate, roles, any."),
      query("query")
        .optional()
        .isString()
        .withMessage("El parámetro de búsqueda debe ser una cadena de texto."),
      query("page")
        .notEmpty()
        .withMessage("El número de página es requerido.")
        .isNumeric()
        .withMessage("El número de página debe ser un valor numérico."),
      query("limit")
        .notEmpty()
        .withMessage("El límite de resultados es requerido.")
        .isNumeric()
        .withMessage("El límite de resultados debe ser un valor numérico."),
    ];
  }

  static ChangeStatus(): ValidationChain[] {
    return [
      param("id")
        .notEmpty()
        .withMessage("El id es requerido.")
        .isNumeric()
        .withMessage("El id debe ser un valor numérico."),
      body("status")
        .notEmpty()
        .withMessage("El estado es requerido.")
        .isBoolean()
        .withMessage("El estado debe ser un valor booleano."),
    ];
  }
}

export const registerUserSchema = new ValidatorMiddleware(UserSchema.register());
export const createUserSchema = new ValidatorMiddleware(UserSchema.create());
export const updateUserSchema = new ValidatorMiddleware(UserSchema.update());
export const getIdSchema = new ValidatorMiddleware(UserSchema.getId());
export const byFilterSchema = new ValidatorMiddleware(UserSchema.byFilter());
export const changeStatusSchema = new ValidatorMiddleware(UserSchema.ChangeStatus());
