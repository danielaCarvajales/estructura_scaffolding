import { Controller } from "../../../infraestructure/interfaces/controllers";
import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { HttpHelper } from "../../../shared/helpers";

import { AuthRepository, UserRepository, EmailRepository } from "../../../domain/repositories";
import { envs } from "../../../config";

export class RecoveryPasswordController implements Controller {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly userRepository: UserRepository,
    private readonly emailRepository: EmailRepository
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    const { email } = httpRequest.body;

    const code: string = Math.floor(100000 + Math.random() * 900000).toString();

    try {
      const user = await this.userRepository.getByEmail(email);

      const token = await this.authRepository.signTokenRecovery(user.id, code);

      const url = `${envs.RECOVERY_PASSWORD_URL}?token=${token}`;

      await this.emailRepository.notifyRecoveryPassword({
        name: `${user.names} ${user.surnames}`,
        url,
        to: user.email,
        code,
      });

      return HttpHelper.success({}, "Correo enviado correctamente.");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
