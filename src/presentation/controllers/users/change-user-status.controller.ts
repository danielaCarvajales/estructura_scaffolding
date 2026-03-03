import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { HttpHelper } from "../../../shared/helpers";

import { UserRepository } from "../../../domain/repositories";

export class ChangeUserStatusController implements Controller {
  constructor(private readonly userRepository: UserRepository) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { id } = httpRequest.params;
      const { status } = httpRequest.body;

      await this.userRepository.changeUserStatus(id, status);

      return HttpHelper.success(
        {},
        `Usuario ${status ? "activado" : "desactivado"} correctamente.`
      );
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
