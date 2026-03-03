import { RegisterUserController } from "../../../presentation/controllers/users";

import { EmailDataSource, UserDataSource, AuthDataSource } from "../../../domain/datasource";

export const makeRegisterUserController = (): RegisterUserController => {
  const userRepository = new UserDataSource();
  const notifierRepository = new EmailDataSource();
  const authRepository = new AuthDataSource();

  const userRegister = new RegisterUserController(
    userRepository,
    notifierRepository,
    authRepository
  );

  return userRegister;
};
