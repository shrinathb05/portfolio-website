import { IBaseRepository } from '../../../shared/database/Repository.interface';
import { Role, Prisma } from '@prisma/client';

/**
 * Interface contract for RoleRepository enforcing Dependency Inversion Principle (DIP).
 */
export interface IRoleRepository extends IBaseRepository<
  Role,
  Prisma.RoleCreateInput,
  Prisma.RoleUpdateInput,
  Prisma.RoleWhereInput,
  Prisma.RoleSelect,
  Prisma.RoleInclude
> {
  /**
   * Find a role record by unique role name.
   * Excludes soft-deleted roles by default.
   */
  findByName(name: string, includeDeleted?: boolean): Promise<Role | null>;

  /**
   * Soft-delete a role record by ID.
   */
  softDelete(id: string): Promise<Role>;
}
