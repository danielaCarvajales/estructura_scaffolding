import { CreateUserBackofficeController } from "../../../presentation/controllers/users";

import { UserDataSource, EmailDataSource, AuthDataSource } from "../../../domain/datasource";

export const makeCreateUserBackOfficeController = (): CreateUserBackofficeController => {
  const userRepository = new UserDataSource();
  const emailRepository = new EmailDataSource();
  const authRepository = new AuthDataSource();

  return new CreateUserBackofficeController(userRepository, emailRepository, authRepository);
};
