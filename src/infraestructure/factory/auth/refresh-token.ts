import { RefreshTokenController } from "../../../presentation/controllers/auth";

import { AuthDataSource } from "../../../domain/datasource";

export const makeRefreshTokenController = (): RefreshTokenController => {
  const authRepository = new AuthDataSource();

  const code = new RefreshTokenController(authRepository);

  return code;
};
