/**
 * Generic query options for repository search & findMany operations.
 *
 * @template WhereInput - Filter query conditions.
 * @template OrderByInput - Sorting criteria.
 * @template SelectInput - Field selection projection.
 * @template IncludeInput - Relational entity inclusion.
 */
export interface FindManyOptions<
  WhereInput = unknown,
  OrderByInput = unknown,
  SelectInput = unknown,
  IncludeInput = unknown,
> {
  where?: WhereInput;
  orderBy?: OrderByInput;
  skip?: number;
  take?: number;
  select?: SelectInput;
  include?: IncludeInput;
  includeDeleted?: boolean;
}

/**
 * Options for findById operation.
 */
export interface FindByIdOptions<SelectInput = unknown, IncludeInput = unknown> {
  select?: SelectInput;
  include?: IncludeInput;
  includeDeleted?: boolean;
}

/**
 * Options for mutation operations (create, update).
 */
export interface MutationOptions<SelectInput = unknown, IncludeInput = unknown> {
  select?: SelectInput;
  include?: IncludeInput;
}

/**
 * Options for delete operations (soft vs hard delete).
 */
export interface DeleteOptions {
  softDelete?: boolean;
}

/**
 * Common soft-deletable entity model interface.
 */
export interface ISoftDeletable {
  deletedAt?: Date | null;
}
