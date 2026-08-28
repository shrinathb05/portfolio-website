import { IUserRepository } from './user.repository.interface';
import { userRepository } from './user.repository';
import { CreateUserDto, UpdateUserDto, UserQueryDto, UserResponseDto } from './user.dto';
import { toUserResponseDto, toUserResponseDtoList } from './user.mapper';
import { USER_ERROR_MESSAGES } from './user.constants';
import { AppError } from '../../../exceptions/AppError';
import { Prisma } from '@prisma/client';

/**
 * UserService encapsulating User Domain Business Logic.
 * Interacts with IUserRepository abstractions without authentication framing.
 */
export class UserService {
  private readonly userRepository: IUserRepository;

  /**
   * @param userRepo - Injected IUserRepository implementation (defaults to singleton userRepository).
   */
  constructor(userRepo: IUserRepository = userRepository) {
    this.userRepository = userRepo;
  }

  /**
   * Retrieves user profile details by ID.
   * @throws AppError.notFound if user does not exist.
   */
  public async getUserById(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw AppError.notFound(USER_ERROR_MESSAGES.NOT_FOUND);
    }

    return toUserResponseDto(user);
  }

  /**
   * Retrieves user profile details by email.
   * @throws AppError.notFound if user does not exist.
   */
  public async getUserByEmail(email: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw AppError.notFound(USER_ERROR_MESSAGES.NOT_FOUND);
    }

    return toUserResponseDto(user);
  }

  /**
   * Retrieves raw User database entity (including hashed password) by email address.
   * Internal helper for authentication credential validation.
   */
  public async getUserEntityByEmail(
    email: string,
  ): Promise<Prisma.UserGetPayload<{ include: { role: true } }> | null> {
    return this.userRepository.findByEmail(email) as any;
  }

  /**
   * Retrieves paginated list of users matching query filters.
   */
  public async getUsers(query: UserQueryDto): Promise<{
    users: UserResponseDto[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {};

    if (query.roleId) {
      where.roleId = query.roleId;
    }

    if (query.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    if (query.search) {
      where.OR = [
        { email: { contains: query.search, mode: 'insensitive' } },
        { firstName: { contains: query.search, mode: 'insensitive' } },
        { lastName: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const [users, total] = await Promise.all([
      this.userRepository.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.userRepository.count(where),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      users: toUserResponseDtoList(users),
      total,
      page,
      limit,
      totalPages,
    };
  }

  /**
   * Creates a new user record.
   * Checks for existing email conflicts before creation.
   * @throws AppError.conflict if email is already registered.
   */
  public async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findByEmail(dto.email, true);

    if (existingUser) {
      throw AppError.conflict(USER_ERROR_MESSAGES.EMAIL_IN_USE);
    }

    const createInput: Prisma.UserCreateInput = {
      email: dto.email,
      password: dto.password,
      firstName: dto.firstName,
      lastName: dto.lastName,
      isActive: dto.isActive ?? true,
      role: {
        connect: { id: dto.roleId },
      },
    };

    const user = await this.userRepository.create(createInput);

    return toUserResponseDto(user);
  }

  /**
   * Updates an existing user record by ID.
   * @throws AppError.notFound if user does not exist.
   */
  public async updateUser(id: string, dto: UpdateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findById(id);

    if (!existingUser) {
      throw AppError.notFound(USER_ERROR_MESSAGES.NOT_FOUND);
    }

    const updateInput: Prisma.UserUpdateInput = {};

    if (dto.firstName !== undefined) updateInput.firstName = dto.firstName;
    if (dto.lastName !== undefined) updateInput.lastName = dto.lastName;
    if (dto.isActive !== undefined) updateInput.isActive = dto.isActive;
    if (dto.roleId) {
      updateInput.role = { connect: { id: dto.roleId } };
    }

    const updatedUser = await this.userRepository.update(id, updateInput);

    return toUserResponseDto(updatedUser);
  }

  /**
   * Soft-deletes a user record by ID.
   * @throws AppError.notFound if user does not exist.
   */
  public async softDeleteUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw AppError.notFound(USER_ERROR_MESSAGES.NOT_FOUND);
    }

    await this.userRepository.softDelete(id);
  }
}

export const userService = new UserService();
