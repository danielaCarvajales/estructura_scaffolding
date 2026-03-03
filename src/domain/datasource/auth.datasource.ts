import jwt, { JwtPayload } from "jsonwebtoken";
import bcrypt, { compareSync } from "bcrypt";

import { envs } from "../../config";

import { AuthRepository, UserRepository } from "../repositories";
import { DataLoginGoogle, SignTokenDto } from "../dtos";
import { CustomError } from "../errors/custom.error";
import { expirationTokenOutput, UserEntity } from "../entities";

import User from "../../data/sequelize/models/user.model";
import { UserDataSource } from "./user.datasource";
import OTP from "../../data/sequelize/models/otp.model";
import { validateAndAddToBlacklist } from "../../shared/helpers/token-black-list.helper";

export class AuthDataSource implements AuthRepository {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserDataSource();
  }

  verifyToken(token: string): SignTokenDto {
    try {
      return jwt.verify(token, envs.JWT_SECRET) as SignTokenDto;
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Token invalido, redirigir al login.");
    }
  }

  async validateCode(user: UserEntity, code: string): Promise<boolean> {
    return user.code === code;
  }

  compare(password: string, hash: string): boolean {
    try {
      return compareSync(password, hash);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al comparar contraseñas.");
    }
  }

  signToken({ id, role_id }: SignTokenDto): string {
    try {
      const token = jwt.sign({ id, role_id }, envs.JWT_SECRET, {
        expiresIn: "30m",
      });

      return token;
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al generar el token.");
    }
  }

  async signTokenRecovery(user_id: number, code: string): Promise<string> {
    try {
      const token = jwt.sign({ id: user_id }, envs.JWT_SECRET, {
        expiresIn: "5m",
      });

      await User.update({ code }, { where: { id: user_id } });

      return token;
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al generar el token de recuperación.");
    }
  }

  async hashPassword(password: string): Promise<string> {
    try {
      return await bcrypt.hash(password, 10);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al generar hash de la contraseña.");
    }
  }

  async verifyOTP(code: string, email: string): Promise<void> {
    try {
      const response = await OTP.findOne({ where: { email }, limit: 1, order: [["id", "DESC"]] });

      if (!response || response.code !== code) {
        throw new Error("El código de verificación es incorrecto.");
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al verificar el código OTP.");
    }
  }

  async refreshToken(tokenRefresh: string): Promise<string> {
    try {
      const decoded = jwt.decode(tokenRefresh, { complete: true });

      if (!decoded) throw CustomError.unauthorized("Token invalido");

      const { exp, id } = decoded.payload as JwtPayload & SignTokenDto;

      await validateAndAddToBlacklist(tokenRefresh, id);

      const { renew, timeRemaining } = this.isTokenWithinExpirationThreshold(exp!);

      if (renew) {
        const payload = jwt.verify(tokenRefresh, envs.JWT_SECRET, {
          ignoreExpiration: true,
        }) as SignTokenDto;

        return this.signToken({
          id: payload.id,
          role_id: payload.role_id,
        });
      }

      if (timeRemaining > 0) {
        return tokenRefresh;
      }

      await User.update({ login: false }, { where: { id } });

      throw CustomError.unauthorized("Token expirado, redirigir al login.");
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al refrescar el token.");
    }
  }

  private isTokenWithinExpirationThreshold(expirationTime: number): expirationTokenOutput {
    try {
      const TOKEN_EXPIRATION = 5 * 60;
      const TOKEN_TOLERANCE = 15 * 60;

      const currentTimeInSeconds = Math.floor(Date.now() / 1000);

      const timeRemaining = expirationTime - currentTimeInSeconds;

      if (timeRemaining > TOKEN_EXPIRATION) {
        return { renew: false, timeRemaining };
      }

      if (timeRemaining <= 0 && Math.abs(timeRemaining) <= TOKEN_TOLERANCE) {
        return { renew: true, timeRemaining };
      }

      return { renew: false, timeRemaining };
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al calcular tiempos del token.");
    }
  }

  async loginWithGoogle(
    payload: DataLoginGoogle
  ): Promise<{ token: string; userData: UserEntity }> {
    try {
      const { email, name, picture } = payload;

      const user = await User.findOne({ where: { email } });
      if (user) await this.userRepository.update(user.id, { login: true, photo_url: picture });
      if (user)
        return {
          token: this.signToken({ id: user.id, role_id: user.role_id }),
          userData: await this.userRepository.getOne(user.id),
        };

      return await this.createForGoogleLogin(name!, email!, picture!);
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al iniciar sesión con Google.");
    }
  }

  private async createForGoogleLogin(
    name: string,
    email: string,
    picture: string
  ): Promise<{ token: string; userData: UserEntity }> {
    try {
      const user = await this.userRepository.create(
        {
          names: name,
          surnames: "",
          email,
          password: "loginWithGoogle",
          role_id: 1, // configurar id según rol utilizado para registro común o cambiar según lógica aplicada.
        },
        true
      );
      await this.userRepository.update(user.id, { login: true, photo_url: picture });
      return {
        token: this.signToken({ id: user.id, role_id: user.role_id }),
        userData: await this.userRepository.getOne(user.id),
      };
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al crear usuario para inicio de sesión con Google.");
    }
  }

  async logout(user_id: number, token: string): Promise<void> {
    try {
      await validateAndAddToBlacklist(token, user_id);
      await User.update({ login: false }, { where: { id: user_id } });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al cerrar sesión.");
    }
  }
}
