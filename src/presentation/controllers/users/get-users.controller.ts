import { UserRepository } from "../../../domain/repositories/user.repository";

import { Controller } from "../../../infraestructure/interfaces/controllers";
import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { HttpHelper } from "../../../shared/helpers";

export class GetUsersController implements Controller {
  constructor(private readonly userRepository: UserRepository) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { page, limit, filter, query } = httpRequest.query;

      const users = await this.userRepository.getAll({
        page,
        limit,
        filter,
        query,
      });

      const indicators = await this.userRepository.getAllIndicators({
        page,
        limit,
        filter,
        query,
      });

      return HttpHelper.success({ ...indicators, ...users }, "Usuarios obtenidos correctamente");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
