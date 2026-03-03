import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../../../infraestructure/types/sequelize";

import { BlackListedToken, UserEntityAttributes } from "../../../domain/entities";

type UserCreationAttributes = Partial<UserEntityAttributes>;

class User extends Model<UserEntityAttributes, UserCreationAttributes> {
  public id!: number;
  public names!: string;
  public surnames!: string;
  public email!: string;
  public date_birth!: Date | null;
  public role_id!: number;
  public code!: string | null;
  public token_black_list!: BlackListedToken[] | null;
  public last_login!: Date | null;
  public active!: boolean;
  public password!: string;
  public login!: boolean | null;
  public photo_url!: string | null;
  public privacy_policies!: boolean | null;
  public terms_and_conditions!: boolean | null;

  static associate(models: { [key: string]: SequelizeModel }) {
    User.belongsTo(models.Role, {
      foreignKey: "role_id",
      as: "role",
    });
  }

  static initModel(sequelize: Sequelize) {
    User.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        names: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        surnames: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        password: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        date_birth: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        last_login: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        active: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        },
        code: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        token_black_list: {
          type: DataTypes.ARRAY(DataTypes.JSONB),
          allowNull: true,
        },
        role_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "roles",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "SET NULL",
        },
        login: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
        },
        photo_url: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        privacy_policies: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
        },
        terms_and_conditions: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: "User",
        paranoid: true,
      }
    );
  }
}

export default User;
