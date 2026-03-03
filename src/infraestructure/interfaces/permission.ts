import { Role } from "../../domain/entities";

enum Permission {
  // Profile
  UPDATE_PASSWORD = "UPDATE_PASSWORD",

  // User
  GET_USER = "GET_USER",
  GET_USERS = "GET_USERS",
  CREATE_USER = "CREATE_USER",
  UPDATE_USER = "UPDATE_USER",
  DELETE_USER = "DELETE_USER",
  CHANGE_USER_STATUS = "CHANGE_USER_STATUS",

  //Rol
  GET_ROLE = "GET_ROLE",
  GET_ROLES = "GET_ROLES",
  CREATE_ROLE = "CREATE_ROLE",
  UPDATE_ROLE = "UPDATE_ROLE",
  DELETE_ROLE = "DELETE_ROLE",
}

export default Permission;

export const permissionsByRol: Record<Role, Permission[]> = {
  Administrador: [
    Permission.UPDATE_PASSWORD,
    Permission.GET_USER,
    Permission.GET_USERS,
    Permission.CREATE_USER,
    Permission.UPDATE_USER,
    Permission.DELETE_USER,
    Permission.CHANGE_USER_STATUS,
    Permission.GET_ROLE,
    Permission.GET_ROLES,
    Permission.CREATE_ROLE,
    Permission.UPDATE_ROLE,
    Permission.DELETE_ROLE,
  ],
  Usuario: [Permission.UPDATE_PASSWORD],
};
