import { Controller } from "../../../infraestructure/interfaces/controllers";
import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { HttpHelper } from "../../../shared/helpers";

import { EmailRepository } from "../../../domain/repositories";

export class SendOTPController implements Controller {
  constructor(private readonly emailRepository: EmailRepository) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { email } = httpRequest.body;

      const code = Math.floor(100000 + Math.random() * 900000).toString();

      await this.emailRepository.sendOTP(code, email);

      return HttpHelper.success({}, "Código enviado correctamente");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
