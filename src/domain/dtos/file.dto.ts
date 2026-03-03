/** DTO for handling file uploads with metadata */
export class UploadFileDto {
  constructor(
    public readonly path: string,
    public readonly buffer: Buffer,
    public readonly mimetype?: string,
    public readonly original_name?: string
  ) {}
}
