import { Controller } from "../../../infraestructure/interfaces/controllers";
import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { AuthRepository } from "../../../domain/repositories";

import { HttpHelper } from "../../../shared/helpers";

export class RefreshTokenController implements Controller {
  constructor(private readonly authRepository: AuthRepository) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { token } = httpRequest.body;

      const access_token = await this.authRepository.refreshToken(token);

      return HttpHelper.success({ access_token }, "Token generado correctamente");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
