import { IBaseRepository } from '../../../shared/database/Repository.interface';
import { User, Prisma } from '@prisma/client';

/**
 * Interface contract for UserRepository enforcing Dependency Inversion Principle (DIP).
 */
export interface IUserRepository extends IBaseRepository<
  User,
  Prisma.UserCreateInput,
  Prisma.UserUpdateInput,
  Prisma.UserWhereInput,
  Prisma.UserSelect,
  Prisma.UserInclude
> {
  /**
   * Find a user record by email address.
   * Excludes soft-deleted users by default.
   */
  findByEmail(email: string, includeDeleted?: boolean): Promise<User | null>;

  /**
   * Soft-delete a user record by ID.
   */
  softDelete(id: string): Promise<User>;
}
