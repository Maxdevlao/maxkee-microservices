import { User, CreateUserDto } from '@maxkee/types';
import { generateId } from '@maxkee/utils';

const users: Map<string, User & { password: string }> = new Map();

export async function findAll(): Promise<User[]> {
  return Array.from(users.values()).map(({ password: _, ...user }) => user);
}

export async function findById(id: string): Promise<User | null> {
  const user = users.get(id);
  if (!user) return null;
  const { password: _, ...safeUser } = user;
  return safeUser;
}

export async function create(dto: CreateUserDto): Promise<User> {
  const now = new Date();
  const user: User & { password: string } = {
    id: generateId(),
    email: dto.email,
    name: dto.name,
    password: dto.password,
    createdAt: now,
    updatedAt: now,
  };
  users.set(user.id, user);
  const { password: _, ...safeUser } = user;
  return safeUser;
}
