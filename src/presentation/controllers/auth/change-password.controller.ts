import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import {
  AuthRepository,
  NotificationRepository,
  UserRepository,
} from "../../../domain/repositories";

import { HttpHelper } from "../../../shared/helpers";
import { CustomError } from "../../../domain/errors/custom.error";

export class ChangePasswordController implements Controller {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly userRepository: UserRepository,
    private readonly notificationRepository: NotificationRepository
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { currentPassword, newPassword, confirmNewPassword } = httpRequest.body;

      const { id } = httpRequest.user!;

      const user = await this.userRepository.getOne(id);

      if (user && user.password === "loginWithGoogle")
        throw CustomError.badRequest(
          "El usuario se logueo con Google, no se puede cambiar la contraseña"
        );

      const isMatching = this.authRepository.compare(currentPassword, user.password!);

      if (!isMatching) throw CustomError.badRequest("La contraseña actual no es valida");

      if (newPassword !== confirmNewPassword)
        throw CustomError.badRequest("La contraseña de confirmación no coincide");

      const hash = await this.authRepository.hashPassword(newPassword);

      await this.userRepository.update(id, { password: hash });

      await this.notificationRepository.create({
        title: "Cambio de contraseña",
        message: "Se a cambiado con éxito tu contraseña!",
        user_id: id,
      });

      return HttpHelper.success({}, "Cambio de contraseña exitoso");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
