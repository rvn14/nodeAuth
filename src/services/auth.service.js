import bcrypt from 'bcrypt';
import { db } from '../utils/client.js';
import { users } from '../models/users.model.js';
import { eq } from 'drizzle-orm';
import { th } from 'zod/v4/locales';

export const hashPassword = async (password) => {
  try {
    return await bcrypt.hash(password, 10);
  } catch (error) {
    throw new Error('Error hashing password', { cause: error });
  }
};

export const comparePassword = async (password, hashedPassword) => {
  try {
    return await bcrypt.compare(password, hashedPassword);
  } catch (error) {
    throw new Error('Error comparing password', { cause: error });
  }
};

export const createUser = async ({ name, email, password, role }) => {
  try {
    const existingUsers = await db.select().from(users).where(eq(users.email, email)).execute();
    if (existingUsers.length > 0) {
      throw new Error('User already exists');
    }

    const hashedPassword = await hashPassword(password);
    const inserted = await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
      role,
    }).returning();

    return inserted[0];
  } catch (error) {
    throw new Error('Error creating user', { cause: error });
  }
};


export const findUserByEmail = async ({email, password}) => {
    try {
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (!user) {
            throw new Error('User not found');
        }

        const isPasswordValid = await comparePassword(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid password');
        }
        return user;
    } catch (error) {
        throw new Error('Error finding user by email', { cause: error });
    }
}