import { Router, Request, Response } from "express";
import { AuthService } from "../lib/auth.js";
import { authenticateToken } from "../middleware/auth.js";

export const authRouter = Router();

/**
 * POST /auth/login
 * Authenticate user and return JWT token
 */
authRouter.post("/login", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        error: "Missing credentials",
        message: "Username and password are required",
      });
    }

    // Authenticate user
    const user = await AuthService.authenticate(username, password);
    if (!user) {
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Username or password is incorrect",
      });
    }

    // Generate token
    const token = AuthService.generateToken(user);

    // Return success response
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      expiresIn: "24h",
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      error: "Internal server error",
      message: "An error occurred during login",
    });
  }
});

/**
 * GET /auth/me
 * Get current user information
 */
authRouter.get("/me", authenticateToken, (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({
      error: "Authentication required",
      message: "Please authenticate first",
    });
  }

  // Get fresh user data
  const user = AuthService.getUserById(req.user.userId);
  if (!user) {
    return res.status(404).json({
      error: "User not found",
      message: "User account no longer exists",
    });
  }

  res.json({
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
});

/**
 * POST /auth/verify
 * Verify if token is valid
 */
authRouter.post("/verify", (req: Request, res: Response) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({
      error: "Token required",
      message: "Please provide a token to verify",
    });
  }

  try {
    const payload = AuthService.verifyToken(token);
    const user = AuthService.getUserById(payload.userId);

    if (!user) {
      return res.status(404).json({
        error: "User not found",
        message: "User account no longer exists",
      });
    }

    res.json({
      valid: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(401).json({
      valid: false,
      error: "Invalid token",
      message: "The provided token is invalid or expired",
    });
  }
});

/**
 * GET /auth/demo-users
 * Get list of demo users for testing (development only)
 */
authRouter.get("/demo-users", (req: Request, res: Response) => {
  if (process.env.NODE_ENV === "production") {
    return res.status(404).json({
      error: "Not found",
      message: "This endpoint is not available in production",
    });
  }

  res.json({
    message: "Demo users for testing",
    users: [
      {
        username: "admin",
        email: "admin@simba.com",
        password: "password",
        role: "admin",
      },
      {
        username: "manager",
        email: "manager@simba.com",
        password: "password",
        role: "manager",
      },
      {
        username: "user",
        email: "user@simba.com",
        password: "password",
        role: "user",
      },
    ],
    note: 'Use any of these credentials to login. Password is "password" for all users.',
  });
});
