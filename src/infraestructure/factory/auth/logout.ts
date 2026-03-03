import { LogOutController } from "../../../presentation/controllers/auth";

import { AuthDataSource } from "../../../domain/datasource";

export const makeLogOutUserController = (): LogOutController => {
  const authRepository = new AuthDataSource();

  const logout = new LogOutController(authRepository);

  return logout;
};
