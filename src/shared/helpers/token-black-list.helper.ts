import jwt from "jsonwebtoken";
import User from "../../data/sequelize/models/user.model";
import { CustomError } from "../../domain/errors/custom.error";

export const validateAndAddToBlacklist = async (tokenRefresh: string, id: number) => {
  const now = Math.floor(Date.now() / 1000);

  const decoded = jwt.decode(tokenRefresh) as { exp?: number } | null;
  if (!decoded || typeof decoded.exp !== "number") {
    throw CustomError.unauthorized("Token inválido");
  }

  const exp = decoded.exp;
  const token = tokenRefresh;

  const user = await User.findOne({ where: { id } });
  if (!user) throw CustomError.notFound("Usuario no encontrado");

  let blackList = user.token_black_list || [];

  const validBlacklist = blackList.filter((item: { token: string; exp: number }) => {
    return item.exp > now;
  });

  if (validBlacklist.some((item: { token: string; exp: number }) => item.token === token)) {
    throw CustomError.unauthorized("Token inválido, por favor inicie sesión nuevamente.");
  }

  validBlacklist.push({ token, exp });

  await User.update({ token_black_list: validBlacklist }, { where: { id } });
};
