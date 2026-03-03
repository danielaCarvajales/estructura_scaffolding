import { LoginWithGoogleController } from "../../../presentation/controllers/auth";

import { AuthDataSource } from "../../../domain/datasource";

export const makeLoginWithGoogleController = (): LoginWithGoogleController => {
  const authDataSource = new AuthDataSource();
  return new LoginWithGoogleController(authDataSource);
};
