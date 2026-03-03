import { AuthDataSource } from "../../../domain/datasource";

import { VerifyOTPRegisterController } from "../../../presentation/controllers/auth";

export const makeVerifyOTPRegisterController = (): VerifyOTPRegisterController => {
  const authDataSource = new AuthDataSource();
  return new VerifyOTPRegisterController(authDataSource);
};
