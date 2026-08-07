import { User } from '@prisma/client';
import { UserResponseDto, CreateUserDto, UpdateUserDto, UserQueryDto } from './user.dto';

export type { UserResponseDto, CreateUserDto, UpdateUserDto, UserQueryDto };

/**
 * Interface representing sanitized User domain attributes.
 */
export interface IUserDomainAttributes extends Omit<User, 'password'> {
  fullName: string;
}
