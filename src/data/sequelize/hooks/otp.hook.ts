// hooks/OTPHooks.ts
import OTP from "../models/otp.model";
import { Op } from "sequelize";

class OTPHooks {
  static async cleanupExpiredOTPs() {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    try {
      await OTP.destroy({
        where: {
          created_at: {
            [Op.lt]: fiveMinutesAgo, // más de 5 minutos de antigüedad
          },
        },
      });
    } catch (error) {
      console.error("Error limpiando OTPs expirados:", error);
      // No lanzar error para que no afecte la creación del nuevo OTP
    }
  }

  static register() {
    OTP.addHook("afterCreate", OTPHooks.cleanupExpiredOTPs);
  }
}

export default OTPHooks;
