import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { AuthRepository, UserRepository } from "../../../domain/repositories";

import { HttpHelper } from "../../../shared/helpers";
import { CustomError } from "../../../domain/errors/custom.error";

export class ResetPasswordController implements Controller {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly userRepository: UserRepository
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { email, newPassword, confirmNewPassword } = httpRequest.body;

      if (newPassword !== confirmNewPassword)
        throw CustomError.badRequest("La contraseña de confirmación no coincide");

      const hash = await this.authRepository.hashPassword(newPassword);

      const user = await this.userRepository.getByEmail(email);

      await this.userRepository.update(user.id, { password: hash });

      return HttpHelper.success({}, "Contraseña restablecida correctamente.");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
