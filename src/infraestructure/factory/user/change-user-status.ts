import { ChangeUserStatusController } from "../../../presentation/controllers/users";

import { UserDataSource } from "../../../domain/datasource";

export const makeChangeUserStatus = (): ChangeUserStatusController => {
  const userRepository = new UserDataSource();
  return new ChangeUserStatusController(userRepository);
};
