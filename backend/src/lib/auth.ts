import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { config } from "./config.js";

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface JWTPayload {
  userId: number;
  username: string;
  email: string;
  role: string;
}

// Hardcoded users for demo (in production, this would come from database)
const DEMO_USERS = [
  {
    id: 1,
    username: "admin",
    email: "admin@simba.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
    role: "admin",
  },
  {
    id: 2,
    username: "manager",
    email: "manager@simba.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
    role: "manager",
  },
  {
    id: 3,
    username: "user",
    email: "user@simba.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // password
    role: "user",
  },
];

export class AuthService {
  /**
   * Generate JWT token for user
   */
  static generateToken(user: User): string {
    const payload: JWTPayload = {
      userId: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    return (jwt.sign as any)(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn,
      issuer: "simba-beer-api",
      audience: "simba-beer-app",
    });
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token: string): JWTPayload {
    try {
      return (jwt.verify as any)(token, config.jwt.secret, {
        issuer: "simba-beer-api",
        audience: "simba-beer-app",
      }) as JWTPayload;
    } catch (error) {
      throw new Error("Invalid or expired token");
    }
  }

  /**
   * Authenticate user with username/email and password
   */
  static async authenticate(
    usernameOrEmail: string,
    password: string
  ): Promise<User | null> {
    // Find user by username or email
    const user = DEMO_USERS.find(
      (u) => u.username === usernameOrEmail || u.email === usernameOrEmail
    );

    if (!user) {
      return null;
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return null;
    }

    // Return user without password
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };
  }

  /**
   * Hash password (utility for creating demo users)
   */
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  /**
   * Get user by ID (for token validation)
   */
  static getUserById(id: number): User | null {
    const user = DEMO_USERS.find((u) => u.id === id);
    if (!user) return null;

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };
  }
}
