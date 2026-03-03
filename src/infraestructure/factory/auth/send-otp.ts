import { SendOTPController } from "../../../presentation/controllers/auth";

import { EmailDataSource } from "../../../domain/datasource";

export const makeSendOTPController = (): SendOTPController => {
  const emailDataSource = new EmailDataSource();
  return new SendOTPController(emailDataSource);
};
