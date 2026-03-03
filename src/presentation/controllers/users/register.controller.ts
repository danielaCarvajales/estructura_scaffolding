import { Controller } from "../../../infraestructure/interfaces/controllers";
import { HttpRequest, HttpResponse } from "../../../infraestructure/interfaces/http-interface";

import { HttpHelper } from "../../../shared/helpers";

import { AuthRepository, EmailRepository, UserRepository } from "../../../domain/repositories";

export class RegisterUserController implements Controller {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly notifierRepository: EmailRepository,
    private readonly authRepository: AuthRepository
  ) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { names, surnames, email, password, privacyPolicies, termsAndConditions } =
        httpRequest.body;

      const hashedPassword = await this.authRepository.hashPassword(password);

      const user = await this.userRepository.create(
        {
          names,
          surnames,
          email,
          password: hashedPassword,
          role_id: 1, //configure con el ID que sea necesario
          privacyPolicies,
          termsAndConditions,
        },
        true
      );

      const token: string = this.authRepository.signToken({
        id: user.id,
        role_id: user.role_id,
      });

      await this.notifierRepository.notifyUser(user);

      return HttpHelper.success({ userData: user, token }, "Usuario creado correctamente.");
    } catch (error) {
      return HttpHelper.serverError(error);
    }
  }
}
