import { VerifyOTPController } from "../../../presentation/controllers/auth";

import { AuthDataSource, UserDataSource } from "../../../domain/datasource";

export const makeVerifyOTPController = (): VerifyOTPController => {
  const authRepository = new AuthDataSource();
  const userRepository = new UserDataSource();
  return new VerifyOTPController(authRepository, userRepository);
};
