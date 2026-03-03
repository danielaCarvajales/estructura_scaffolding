import { NextFunction, Response } from "express";

import { CustomError } from "../../domain/errors/custom.error";

import { AuthDataSource, UserDataSource } from "../../domain/datasource";
import { CustomRequest, CustomSocket } from "../../infraestructure/interfaces/http-interface";
import { validateAndAddToBlacklist } from "../../shared/helpers/token-black-list.helper";

export class AuthHandler {
  static checkToken = async (req: CustomRequest, _res: Response, next: NextFunction) => {
    try {
      let token = null;

      if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (!token) {
        throw CustomError.forbidden("El token es requerido.");
      }

      const decodedToken = new AuthDataSource().verifyToken(token);

      const user = await new UserDataSource().getOne(decodedToken.id);

      if (!user.login) throw CustomError.unauthorized("El usuario no tiene una sesión activa.");

      const blackList = user.token_black_list;

      if (blackList) {
        if (blackList.includes(token)) {
          throw CustomError.unauthorized("Token invalido, redirigir al login.");
        }
      }

      req.user = user;
      req.token = token;

      next();
    } catch (error) {
      next(error);
    }
  };

  static checkTokenRecovery = async (req: CustomRequest, _res: Response, next: NextFunction) => {
    try {
      let token = null;

      if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (!token) {
        throw CustomError.forbidden("El token es requerido.");
      }

      const decodedToken = new AuthDataSource().verifyToken(token);

      await validateAndAddToBlacklist(token, decodedToken.id);

      const user = await new UserDataSource().getOne(decodedToken.id);

      const blackList = user.token_black_list;

      if (blackList) {
        if (blackList.includes(token)) {
          throw CustomError.unauthorized("Token invalido, redirigir al login.");
        }
      }

      next();
    } catch (error) {
      next(error);
    }
  };

  static checkTokenSocket = async (
    socket: CustomSocket,
    // eslint-disable-next-line @typescript-eslint/ban-types
    next: Function
  ) => {
    let token = null;

    if (socket.handshake.headers.token || socket.handshake.auth.token) {
      token = socket.handshake.headers.token || socket.handshake.auth.token;
    }

    if (!token) return next(CustomError.forbidden("El token es requerido."));

    try {
      const decodedToken = new AuthDataSource().verifyToken(token);

      const user = await new UserDataSource().getOne(decodedToken.id);

      socket.user = user;

      next();
    } catch (error) {
      next(error);
    }
  };
}
