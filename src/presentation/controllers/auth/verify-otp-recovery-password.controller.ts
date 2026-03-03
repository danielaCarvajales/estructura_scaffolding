import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpHelper } from "../../../shared/helpers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { AuthRepository, UserRepository } from "../../../domain/repositories";

export class VerifyOTPController implements Controller {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly userRepository: UserRepository
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { code, email } = httpRequest.body;

      await this.authRepository.verifyOTP(code, email);
      const user = await this.userRepository.getByEmail(email);
      const { id } = user;
      const token = await this.authRepository.signTokenRecovery(id, code);
      return HttpHelper.success({ token }, "Código verificado correctamente");
    } catch (error) {
      console.log(error);

      return HttpHelper.serverError(error);
    }
  }
}
