import { User, Role } from '@prisma/client';

/**
 * User Domain Entity Representation
 */
export class UserEntity implements User {
  public id!: string;
  public email!: string;
  public password!: string;
  public firstName!: string | null;
  public lastName!: string | null;
  public isActive!: boolean;
  public roleId!: string;
  public createdAt!: Date;
  public updatedAt!: Date;
  public deletedAt!: Date | null;
  public role?: Role;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }

  /**
   * Computed property returning user's full name or email fallback.
   */
  public get fullName(): string {
    if (this.firstName && this.lastName) {
      return `${this.firstName} ${this.lastName}`;
    }
    return this.firstName || this.lastName || this.email;
  }

  /**
   * Status check helper indicating if record is soft-deleted.
   */
  public get isDeleted(): boolean {
    return this.deletedAt !== null;
  }
}
