import User from "../../data/sequelize/models/user.model";

export class DBValidator {
  static async userExist(id: number): Promise<void> {
    const exist = await User.count({ where: { id } });

    if (!exist) throw new Error(`El usuario con el id ${id} no existe.`);
  }

  static async userEmailExist(email: string): Promise<void> {
    const exist = await User.count({ where: { email } });

    if (!exist) throw new Error(`No hay un usuario con el correo ${email} registrado.`);
  }

  static async userEmailNotExist(email: string): Promise<void> {
    const exist = await User.count({ where: { email } });

    if (exist) throw new Error(`El correo ${email} ya está registrado.`);
  }
}
