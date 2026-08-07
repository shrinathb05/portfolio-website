import { IBaseRepository } from './Repository.interface';
import {
  FindManyOptions,
  FindByIdOptions,
  MutationOptions,
  DeleteOptions,
} from './Repository.types';

/**
 * Minimal Prisma Model Delegate Interface.
 * Captures standard Prisma ORM delegate methods for generic database access.
 */
export interface IPrismaModelDelegate<
  T,
  CreateInput,
  UpdateInput,
  WhereInput,
  SelectInput,
  IncludeInput,
> {
  findFirst(args?: {
    where?: WhereInput;
    select?: SelectInput;
    include?: IncludeInput;
  }): Promise<T | null>;

  findMany(args?: {
    where?: WhereInput;
    orderBy?: any;
    skip?: number;
    take?: number;
    select?: SelectInput;
    include?: IncludeInput;
  }): Promise<T[]>;

  create(args: { data: CreateInput; select?: SelectInput; include?: IncludeInput }): Promise<T>;

  update(args: {
    where: Record<string, unknown>;
    data: UpdateInput;
    select?: SelectInput;
    include?: IncludeInput;
  }): Promise<T>;

  delete(args: {
    where: Record<string, unknown>;
    select?: SelectInput;
    include?: IncludeInput;
  }): Promise<T>;

  updateMany(args: { where?: WhereInput; data: UpdateInput }): Promise<{ count: number }>;

  count(args?: { where?: WhereInput }): Promise<number>;
}

/**
 * Abstract Generic Base Repository Implementation.
 * Implements reusable CRUD operations using Prisma ORM model delegates.
 * Enforces DRY principles and Clean Architecture across feature repositories.
 */
export abstract class BaseRepository<
  T,
  CreateInput = unknown,
  UpdateInput = unknown,
  WhereInput = unknown,
  SelectInput = unknown,
  IncludeInput = unknown,
> implements IBaseRepository<T, CreateInput, UpdateInput, WhereInput, SelectInput, IncludeInput> {
  protected readonly modelDelegate: IPrismaModelDelegate<
    T,
    CreateInput,
    UpdateInput,
    WhereInput,
    SelectInput,
    IncludeInput
  >;
  protected readonly supportsSoftDelete: boolean;

  /**
   * @param modelDelegate - The Prisma model delegate instance (e.g. `prisma.user`, `prisma.role`).
   * @param supportsSoftDelete - Whether the underlying entity supports soft delete via `deletedAt` (defaults to true).
   */
  constructor(
    modelDelegate: IPrismaModelDelegate<
      T,
      CreateInput,
      UpdateInput,
      WhereInput,
      SelectInput,
      IncludeInput
    >,
    supportsSoftDelete: boolean = true,
  ) {
    this.modelDelegate = modelDelegate;
    this.supportsSoftDelete = supportsSoftDelete;
  }

  /**
   * Find an entity by its unique ID.
   * Excludes soft-deleted entities by default unless includeDeleted is set to true.
   */
  public async findById(
    id: string,
    options?: FindByIdOptions<SelectInput, IncludeInput>,
  ): Promise<T | null> {
    const whereCondition = (this.supportsSoftDelete && !options?.includeDeleted
      ? { id, deletedAt: null }
      : { id }) as unknown as WhereInput;

    return this.modelDelegate.findFirst({
      where: whereCondition,
      select: options?.select,
      include: options?.include,
    });
  }

  /**
   * Find multiple entities matching filter criteria.
   * Excludes soft-deleted entities by default unless includeDeleted is set to true.
   */
  public async findMany(
    options?: FindManyOptions<WhereInput, unknown, SelectInput, IncludeInput>,
  ): Promise<T[]> {
    const baseWhere = (options?.where ?? {}) as Record<string, unknown>;
    const whereCondition = (this.supportsSoftDelete && !options?.includeDeleted
      ? { ...baseWhere, deletedAt: null }
      : baseWhere) as unknown as WhereInput;

    return this.modelDelegate.findMany({
      where: whereCondition,
      orderBy: options?.orderBy,
      skip: options?.skip,
      take: options?.take,
      select: options?.select,
      include: options?.include,
    });
  }

  /**
   * Create a new entity record.
   */
  public async create(
    data: CreateInput,
    options?: MutationOptions<SelectInput, IncludeInput>,
  ): Promise<T> {
    return this.modelDelegate.create({
      data,
      select: options?.select,
      include: options?.include,
    });
  }

  /**
   * Update an existing entity record by ID.
   */
  public async update(
    id: string,
    data: UpdateInput,
    options?: MutationOptions<SelectInput, IncludeInput>,
  ): Promise<T> {
    return this.modelDelegate.update({
      where: { id },
      data,
      select: options?.select,
      include: options?.include,
    });
  }

  /**
   * Delete an entity by ID.
   * Performs soft-delete by setting `deletedAt` timestamp unless softDelete is explicitly set to false.
   */
  public async delete(id: string, options?: DeleteOptions): Promise<T> {
    const isSoftDelete = this.supportsSoftDelete && (options?.softDelete ?? true);

    if (isSoftDelete) {
      return this.modelDelegate.update({
        where: { id },
        data: { deletedAt: new Date() } as unknown as UpdateInput,
      });
    }

    return this.modelDelegate.delete({
      where: { id },
    });
  }

  /**
   * Count total entities matching filter criteria.
   */
  public async count(where?: WhereInput, includeDeleted: boolean = false): Promise<number> {
    const baseWhere = (where ?? {}) as Record<string, unknown>;
    const whereCondition = (this.supportsSoftDelete && !includeDeleted
      ? { ...baseWhere, deletedAt: null }
      : baseWhere) as unknown as WhereInput;

    return this.modelDelegate.count({
      where: whereCondition,
    });
  }
}
