import { ResetPasswordController } from "../../../presentation/controllers/auth";

import { AuthDataSource, UserDataSource } from "../../../domain/datasource";

export const makeResetPasswordController = (): ResetPasswordController => {
  const authRepository = new AuthDataSource();
  const userRepository = new UserDataSource();

  return new ResetPasswordController(authRepository, userRepository);
};
