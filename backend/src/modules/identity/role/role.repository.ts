import { BaseRepository } from '../../../shared/database/BaseRepository';
import { Role, Prisma } from '@prisma/client';
import { prisma } from '../../../lib/prisma';
import { IRoleRepository } from './role.repository.interface';

/**
 * RoleRepository implementation interfacing with Prisma Client.
 * Subclasses BaseRepository to inherit standard CRUD operations.
 */
export class RoleRepository
  extends BaseRepository<
    Role,
    Prisma.RoleCreateInput,
    Prisma.RoleUpdateInput,
    Prisma.RoleWhereInput,
    Prisma.RoleSelect,
    Prisma.RoleInclude
  >
  implements IRoleRepository
{
  constructor() {
    super(prisma.role as any);
  }

  /**
   * Find a role entity by unique role name.
   * Excludes soft-deleted records by default.
   */
  public async findByName(name: string, includeDeleted: boolean = false): Promise<Role | null> {
    const whereCondition: Prisma.RoleWhereInput = includeDeleted
      ? { name }
      : { name, deletedAt: null };

    return this.modelDelegate.findFirst({
      where: whereCondition,
    });
  }

  /**
   * Performs soft deletion on role record by setting deletedAt timestamp.
   */
  public async softDelete(id: string): Promise<Role> {
    return this.delete(id, { softDelete: true });
  }
}

export const roleRepository = new RoleRepository();
