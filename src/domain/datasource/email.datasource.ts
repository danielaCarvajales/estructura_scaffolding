import nodemailer from "nodemailer";
import pug from "pug";
import path from "path";
import { htmlToText } from "html-to-text";

import { EmailRepository } from "../repositories/email.repository";

import { UserEntity } from "../entities/user.entity";
import { SendEmailOptionsDto, SendRecoveryDto } from "../dtos";

import { envs } from "../../config";
import OTP from "../../data/sequelize/models/otp.model";
import { CustomError } from "../errors/custom.error";

export class EmailDataSource implements EmailRepository {
  async notifyRecoveryPassword(data: SendRecoveryDto): Promise<void> {
    try {
      await OTP.create({ email: data.to, code: data.code });
      await this.sendMail({
        data,
        subject: "Recuperación de Contraseña",
        template: "recoveryPassword",
        to: data.to,
      });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al notificar la recuperación de contraseña.");
    }
  }

  async notifyUser(_user: UserEntity): Promise<void> {
    // const mailOptions: SendMailOptions = {
    //   from: "Nombre del proyecto/empresa",
    //   to: user.email,
    //   subject: "Asunto",
    //   text: `El usuario ${user.name} ${user.lastName} fue registrado con éxito`,
    // };
    // await this.sendMail(mailOptions);
  }

  async sendOTP(code: string, email: string): Promise<void> {
    try {
      await OTP.create({ email, code });
      await this.sendMail({
        to: email,
        data: { code },
        subject: "Código de Verificación",
        template: "sendOTPCode",
      });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al enviar el código OTP.");
    }
  }

  async sendWelcomeEmail(names: string, email: string, password: string): Promise<void> {
    try {
      await this.sendMail({
        to: email,
        data: { names, email, password },
        subject: "Bienvenido a Scaffolding",
        template: "welcome",
      });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al enviar el correo de bienvenida.");
    }
  }

  async sendMail({ data, template, to, subject }: SendEmailOptionsDto): Promise<void> {
    try {
      const html = pug.renderFile(
        path.join(`${__dirname}/../../presentation/views/email/${template}.pug`),
        data
      );

      if (envs.NODE_ENV === "production") {
        return console.log("Correo produccion");
      }

      const transporter = nodemailer.createTransport({
        host: "smtp.mailtrap.io",
        port: 2525,
        auth: {
          user: envs.EMAILTRAP_USER,
          pass: envs.EMAILTRAP_PASS,
        },
      });

      await transporter.sendMail({
        from: "manueldazafon@gmail.com",
        to: to,
        subject,
        html,
        text: htmlToText(html),
      });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al enviar el correo electrónico.");
    }
  }
}
