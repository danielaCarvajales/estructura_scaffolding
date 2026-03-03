import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpHelper } from "../../../shared/helpers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { AuthRepository } from "../../../domain/repositories";

export class VerifyOTPRegisterController implements Controller {
  constructor(private readonly authRepository: AuthRepository) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { code, email } = httpRequest.body;

      await this.authRepository.verifyOTP(code, email);
      return HttpHelper.success({}, "Código verificado correctamente");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
