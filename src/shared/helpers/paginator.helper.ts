import { FindOptions, Model, ModelStatic } from "sequelize";
import to from "await-to-js";

import { CustomError } from "../../domain/errors/custom.error";

import { PaginatedResponse } from "../../infraestructure/interfaces/paginator";

interface paginateOptions {
  currentPage?: number;
  limitTo?: number;
  options: FindOptions;
}

export class Paginator<T extends Model> {
  private model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

  async paginate({
    currentPage = 1,
    limitTo = 20,
    options,
  }: paginateOptions): Promise<PaginatedResponse<T>> {
    const offset = (currentPage - 1) * limitTo;

    const [errorTotal, resultsTotal] = await to(this.model.findAll<T>(options));

    if (errorTotal) {
      throw CustomError.internalServer(errorTotal.message);
    }

    const totalRecords = resultsTotal.length;

    const [error, results] = await to(
      this.model.findAll<T>({ ...options, offset, limit: limitTo, subQuery: false })
    );

    if (error) {
      throw CustomError.internalServer(error.message);
    }

    const lastPage = totalRecords > 0 ? Math.ceil(totalRecords / limitTo) : 0;

    const hasMorePages = currentPage < lastPage;

    return {
      lastPage,
      totalRecords,
      currentPage: +currentPage,
      hasMorePages,
      data: results,
    };
  }
}
