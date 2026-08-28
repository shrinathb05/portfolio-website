import { IRoleRepository } from './role.repository.interface';
import { roleRepository } from './role.repository';
import { CreateRoleDto, UpdateRoleDto, RoleQueryDto, RoleResponseDto } from './role.dto';
import { toRoleResponseDto, toRoleResponseDtoList } from './role.mapper';
import { ROLE_ERROR_MESSAGES, SYSTEM_ROLES } from './role.constants';
import { AppError } from '../../../exceptions/AppError';
import { Prisma } from '@prisma/client';

/**
 * RoleService encapsulating Role Domain Business Logic.
 * Interacts with IRoleRepository abstractions for access role governance.
 */
export class RoleService {
  private readonly roleRepository: IRoleRepository;

  /**
   * @param roleRepo - Injected IRoleRepository implementation (defaults to singleton roleRepository).
   */
  constructor(roleRepo: IRoleRepository = roleRepository) {
    this.roleRepository = roleRepo;
  }

  /**
   * Retrieves role details by ID.
   * @throws AppError.notFound if role does not exist.
   */
  public async getRoleById(id: string): Promise<RoleResponseDto> {
    const role = await this.roleRepository.findById(id);

    if (!role) {
      throw AppError.notFound(ROLE_ERROR_MESSAGES.NOT_FOUND);
    }

    return toRoleResponseDto(role);
  }

  /**
   * Retrieves role details by unique role name.
   * @throws AppError.notFound if role does not exist.
   */
  public async getRoleByName(name: string): Promise<RoleResponseDto> {
    const role = await this.roleRepository.findByName(name.toUpperCase());

    if (!role) {
      throw AppError.notFound(ROLE_ERROR_MESSAGES.NOT_FOUND);
    }

    return toRoleResponseDto(role);
  }

  /**
   * Retrieves list of all access roles matching optional search filter.
   */
  public async getRoles(query?: RoleQueryDto): Promise<RoleResponseDto[]> {
    const where: Prisma.RoleWhereInput = {};

    if (query?.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const roles = await this.roleRepository.findMany({
      where,
      orderBy: { name: 'asc' },
    });

    return toRoleResponseDtoList(roles);
  }

  /**
   * Creates a new access role.
   * Normalizes role name to uppercase and checks for existing role name conflicts.
   * @throws AppError.conflict if role name already exists.
   */
  public async createRole(dto: CreateRoleDto): Promise<RoleResponseDto> {
    const normalizedName = dto.name.toUpperCase();
    const existingRole = await this.roleRepository.findByName(normalizedName, true);

    if (existingRole) {
      throw AppError.conflict(ROLE_ERROR_MESSAGES.NAME_ALREADY_EXISTS);
    }

    const createInput: Prisma.RoleCreateInput = {
      name: normalizedName,
      description: dto.description || null,
    };

    const role = await this.roleRepository.create(createInput);

    return toRoleResponseDto(role);
  }

  /**
   * Updates an existing role record by ID.
   * Prevents modifying names of system default roles (ADMIN, USER, GUEST).
   * @throws AppError.notFound if role does not exist.
   * @throws AppError.badRequest if attempting to rename system role.
   */
  public async updateRole(id: string, dto: UpdateRoleDto): Promise<RoleResponseDto> {
    const existingRole = await this.roleRepository.findById(id);

    if (!existingRole) {
      throw AppError.notFound(ROLE_ERROR_MESSAGES.NOT_FOUND);
    }

    const isSystemRole = Object.values(SYSTEM_ROLES).includes(
      existingRole.name.toUpperCase() as any,
    );

    if (dto.name && dto.name.toUpperCase() !== existingRole.name.toUpperCase()) {
      if (isSystemRole) {
        throw AppError.badRequest(ROLE_ERROR_MESSAGES.CANNOT_MODIFY_SYSTEM_ROLE_NAME);
      }

      const duplicateRole = await this.roleRepository.findByName(dto.name.toUpperCase(), true);
      if (duplicateRole && duplicateRole.id !== id) {
        throw AppError.conflict(ROLE_ERROR_MESSAGES.NAME_ALREADY_EXISTS);
      }
    }

    const updateInput: Prisma.RoleUpdateInput = {};

    if (dto.name && !isSystemRole) {
      updateInput.name = dto.name.toUpperCase();
    }

    if (dto.description !== undefined) {
      updateInput.description = dto.description;
    }

    const updatedRole = await this.roleRepository.update(id, updateInput);

    return toRoleResponseDto(updatedRole);
  }

  /**
   * Soft-deletes a role record by ID.
   * Protects core system default roles (ADMIN, USER, GUEST) against deletion.
   * @throws AppError.notFound if role does not exist.
   * @throws AppError.badRequest if attempting to delete a system role.
   */
  public async softDeleteRole(id: string): Promise<void> {
    const role = await this.roleRepository.findById(id);

    if (!role) {
      throw AppError.notFound(ROLE_ERROR_MESSAGES.NOT_FOUND);
    }

    const isSystemRole = Object.values(SYSTEM_ROLES).includes(role.name.toUpperCase() as any);

    if (isSystemRole) {
      throw AppError.badRequest(ROLE_ERROR_MESSAGES.CANNOT_DELETE_SYSTEM_ROLE);
    }

    await this.roleRepository.softDelete(id);
  }
}

export const roleService = new RoleService();
