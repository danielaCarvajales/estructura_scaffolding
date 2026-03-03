export type Role = "Administrador" | "Usuario";

export interface RoleEntityAttributes {
  id: number;
  name: string;
  description?: string | null;
}
export class RoleEntity {
  constructor(public id: number, public name: string, public description?: string | null) {}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static fromObject(object: { [key: string]: any }): RoleEntity {
    const { id, name, description } = object;

    return new RoleEntity(id, name, description);
  }
}
