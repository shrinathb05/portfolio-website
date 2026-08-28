import { BaseRepository } from '../../../shared/database/BaseRepository';
import { User, Prisma } from '@prisma/client';
import { prisma } from '../../../lib/prisma';
import { IUserRepository } from './user.repository.interface';

/**
 * UserRepository implementation interfacing with Prisma Client.
 * Subclasses BaseRepository to inherit standard CRUD operations.
 */
export class UserRepository
  extends BaseRepository<
    User,
    Prisma.UserCreateInput,
    Prisma.UserUpdateInput,
    Prisma.UserWhereInput,
    Prisma.UserSelect,
    Prisma.UserInclude
  >
  implements IUserRepository
{
  constructor() {
    super(prisma.user as any);
  }

  /**
   * Find a user entity by unique email address.
   * Excludes soft-deleted records by default.
   */
  public async findByEmail(email: string, includeDeleted: boolean = false): Promise<User | null> {
    const whereCondition: Prisma.UserWhereInput = includeDeleted
      ? { email }
      : { email, deletedAt: null };

    return this.modelDelegate.findFirst({
      where: whereCondition,
    });
  }

  /**
   * Performs soft deletion on user record by setting deletedAt timestamp.
   */
  public async softDelete(id: string): Promise<User> {
    return this.delete(id, { softDelete: true });
  }
}

export const userRepository = new UserRepository();
