/* eslint-disable @typescript-eslint/no-explicit-any */

export class FileEntity {
  constructor(public url: string, public file_name: string) {}

  static fromObject(object: { [key: string]: any }): FileEntity {
    const { url, file_name } = object;

    return new FileEntity(url, file_name);
  }
}
