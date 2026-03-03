import { UploadApiResponse } from "cloudinary";
import sharp from "sharp";
import { UploadFileDto } from "../../domain/dtos";
import { FileEntity } from "../../domain/entities";
import { FileRepository } from "../repositories/file.repository";

import cloudinary from "../../config/cloudinary.config";
import { CustomError } from "../errors/custom.error";

/**
 * FileDataSource class implements FileRepository interface to handle file operations
 * Provides functionality for uploading, downloading, deleting and processing image files
 * Uses Cloudinary as the cloud storage service
 */

/**
 * @class FileDataSource
 * @implements {FileRepository}
 *
 * @description
 * Handles all file-related operations including:
 * - File uploads to Cloudinary
 * - Image format conversion to WebP
 * - File deletion from Cloudinary
 * - File downloads from remote URLs
 */

export class FileDataSource implements FileRepository {
  /**
   * Uploads a file to Cloudinary cloud storage
   * @param buffer - The file buffer containing the file data
   * @param path - The destination folder path in Cloudinary
   * @param original_name - Original filename of the uploaded file
   * @returns Promise<FileEntity> with the uploaded file URL and filename
   */
  async upload({ buffer, path, original_name }: UploadFileDto): Promise<FileEntity> {
    try {
      const timestamp = Date.now();
      const file_name = `${timestamp}_${original_name}`;
      const result = await new Promise<UploadApiResponse>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: path, public_id: `${file_name}` },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result as UploadApiResponse);
            }
          }
        );

        uploadStream.end(buffer);
      });

      return { url: result.secure_url, file_name: `${path}/${file_name}` };
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al subir el archivo.");
    }
  }

  /**
   * Converts an image buffer to WebP format
   * @param imageBuffer - Buffer containing the original image data
   * @returns Promise<Buffer> with the converted WebP image data
   */
  changeImageFormat(imageBuffer: Buffer): Promise<Buffer> {
    try {
      return sharp(imageBuffer).webp().toBuffer();
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer("Error al cambiar el formato de la imagen.");
    }
  }

  /**
   * Deletes a file from Cloudinary storage
   * @param file_name - Name of the file to delete from Cloudinary
   * @throws Error if deletion fails
   */
  async delete(file_name: string): Promise<void> {
    try {
      cloudinary.utils;
      const result = await cloudinary.uploader.destroy(file_name);

      if (result.result !== "ok") {
        throw new Error(`${file_name}`);
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      }
      throw CustomError.internalServer(`Error al eliminar imágenes de cloudinary.`);
    }
  }
}
