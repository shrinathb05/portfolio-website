import {
  FindManyOptions,
  FindByIdOptions,
  MutationOptions,
  DeleteOptions,
} from './Repository.types';

/**
 * Generic Base Repository Interface enforcing Dependency Inversion Principle (DIP).
 * Provides standard, strongly-typed CRUD operation contracts for all domain entities.
 *
 * @template T - Entity / Domain Model type.
 * @template CreateInput - Data payload required to create an entity.
 * @template UpdateInput - Data payload required to update an entity.
 * @template WhereInput - Filter query conditions type.
 * @template SelectInput - Field selection projection type.
 * @template IncludeInput - Relational inclusion type.
 */
export interface IBaseRepository<
  T,
  CreateInput = unknown,
  UpdateInput = unknown,
  WhereInput = unknown,
  SelectInput = unknown,
  IncludeInput = unknown,
> {
  /**
   * Find an entity by its primary key ID.
   */
  findById(id: string, options?: FindByIdOptions<SelectInput, IncludeInput>): Promise<T | null>;

  /**
   * Retrieve multiple entities matching search criteria.
   */
  findMany(options?: FindManyOptions<WhereInput, unknown, SelectInput, IncludeInput>): Promise<T[]>;

  /**
   * Create a new entity record.
   */
  create(data: CreateInput, options?: MutationOptions<SelectInput, IncludeInput>): Promise<T>;

  /**
   * Update an existing entity record by ID.
   */
  update(
    id: string,
    data: UpdateInput,
    options?: MutationOptions<SelectInput, IncludeInput>,
  ): Promise<T>;

  /**
   * Delete an entity by ID (supports soft delete and hard delete).
   */
  delete(id: string, options?: DeleteOptions): Promise<T>;

  /**
   * Count total entities matching filter criteria.
   */
  count(where?: WhereInput, includeDeleted?: boolean): Promise<number>;
}
