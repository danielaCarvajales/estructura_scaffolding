import { UploadFileDto } from "../dtos";

import { FileEntity } from "../entities";

export abstract class FileRepository {
  abstract upload(data: UploadFileDto): Promise<FileEntity>;
  abstract changeImageFormat(imageBuffer: Buffer): Promise<Buffer>;
  abstract delete(file_name: string): Promise<void>;
}
