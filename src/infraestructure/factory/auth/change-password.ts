import { ChangePasswordController } from "../../../presentation/controllers/auth";

import { AuthDataSource, UserDataSource, NotificationDataSource } from "../../../domain/datasource";

export const makeChangePasswordController = (): ChangePasswordController => {
  const authRepository = new AuthDataSource();
  const userRepository = new UserDataSource();
  const notificationRepository = new NotificationDataSource();

  const user = new ChangePasswordController(authRepository, userRepository, notificationRepository);

  return user;
};
