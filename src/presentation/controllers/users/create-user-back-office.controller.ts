import { Controller } from "../../../infraestructure/interfaces/controllers";

import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { HttpHelper } from "../../../shared/helpers";

import { UserRepository, EmailRepository, AuthRepository } from "../../../domain/repositories";
import { codeRandom } from "../../../shared/helpers/code-random";

export class CreateUserBackofficeController implements Controller {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly emailRepository: EmailRepository,
    private readonly authRepository: AuthRepository
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { names, surnames, email } = httpRequest.body;

      const password = codeRandom(13);
      const hashedPassword = await this.authRepository.hashPassword(password);

      const user = await this.userRepository.create(
        {
          names,
          surnames,
          email,
          password: hashedPassword,
          role_id: 2, //configure con el ID que sea necesario
          privacyPolicies: true,
          termsAndConditions: true,
        },
        false
      );

      await this.emailRepository.sendWelcomeEmail(`${names} ${surnames}`, email, password);

      return HttpHelper.success({ user }, "Usuario creado correctamente.");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
