import { DataTypes, Model, Sequelize } from "sequelize";

import { OTPEntityAttributes } from "../../../domain/entities/otp.entity";
import OTPHooks from "../hooks/otp.hook";

type OTPEntityCreationAttributes = Partial<OTPEntityAttributes>;

class OTP extends Model<OTPEntityAttributes, OTPEntityCreationAttributes> {
  public id!: number;
  public code!: string;
  public email!: string;
  public created_at!: Date;

  static initModel(sequelize: Sequelize) {
    OTP.init(
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        code: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
        },
      },
      {
        sequelize,
        modelName: "OTP",
      }
    );

    OTPHooks.register();
  }
}

export default OTP;
