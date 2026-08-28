import { Role, User } from '@prisma/client';

/**
 * Role Domain Entity Model
 */
export class RoleEntity implements Role {
  public id!: string;
  public name!: string;
  public description!: string | null;
  public createdAt!: Date;
  public updatedAt!: Date;
  public deletedAt!: Date | null;
  public users?: User[];

  constructor(partial: Partial<RoleEntity>) {
    Object.assign(this, partial);
  }

  /**
   * Helper check indicating if the role is a system default role (ADMIN, USER, GUEST).
   */
  public get isSystemRole(): boolean {
    return ['ADMIN', 'USER', 'GUEST'].includes(this.name.toUpperCase());
  }

  /**
   * Status check indicating if role is soft-deleted.
   */
  public get isDeleted(): boolean {
    return this.deletedAt !== null;
  }
}
