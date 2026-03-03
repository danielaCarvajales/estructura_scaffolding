import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../../../infraestructure/types/sequelize";

import { NotificationEntityAttributes } from "../../../domain/entities";
import NotificationHook from "../hooks/notification.sequelize.hook";

type NotificationCreationAttributes = Partial<NotificationEntityAttributes>;

class Notification extends Model<NotificationEntityAttributes, NotificationCreationAttributes> {
  public id!: number;
  public title!: string;
  public message!: string;
  public is_read!: boolean;
  public user_id!: number;

  static associate(models: { [key: string]: SequelizeModel }) {
    Notification.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });
  }

  static initModel(sequelize: Sequelize) {
    Notification.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        title: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        message: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        is_read: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "users",
            key: "id",
          },
        },
      },
      {
        sequelize,
        modelName: "Notification",
      }
    );

    NotificationHook.register();
  }
}

export default Notification;
