import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpHelper } from "../../../shared/helpers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { AuthRepository } from "../../../domain/repositories";

export class LoginWithGoogleController implements Controller {
  constructor(private readonly authRepository: AuthRepository) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const data = httpRequest.body;

      const { token, userData } = await this.authRepository.loginWithGoogle(data);

      return HttpHelper.success(
        { token, userData },
        "Has iniciado sesión con google correctamente"
      );
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
