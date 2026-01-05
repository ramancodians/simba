import { getAuthToken } from "./auth";

const API_BASE_URL = "http://localhost:4001/api";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: object;
}

export interface ApiError {
  message: string;
  status?: number;
}

/**
 * Login to Simba Beer app
 */
export const login = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw {
        message:
          error.message || "Login failed. Please check your credentials.",
        status: response.status,
      };
    }

    return await response.json();
  } catch (error: unknown) {
    const err = error as ApiError;
    if (err.message && err.status !== undefined) {
      throw err;
    }
    throw {
      message: "Network error. Please check your connection and try again.",
      status: 0,
    };
  }
};

/**
 * Get user information
 */
export const getUserInfo = async (): Promise<object> => {
  const token = getAuthToken();

  if (!token) {
    throw {
      message: "No authentication token found",
      status: 401,
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw {
        message: error.message || "Failed to fetch user information",
        status: response.status,
      };
    }

    return await response.json();
  } catch (error: unknown) {
    const err = error as ApiError;
    if (err.message && err.status !== undefined) {
      throw err;
    }
    throw {
      message: "Network error. Please check your connection and try again.",
      status: 0,
    };
  }
};

/**
 * Logout (optional server-side logout)
 */
export const logout = async (): Promise<void> => {
  const token = getAuthToken();

  if (!token) return;

  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    console.error("Logout error:", error);
  }
};

export interface UploadedFile {
  originalName: string;
  key: string;
  location: string;
  size: number;
  mimetype: string;
}

export interface UploadResponse {
  message: string;
  file?: UploadedFile;
  files?: UploadedFile[];
}

/**
 * Upload a single file to S3
 */
export const uploadFile = async (file: File): Promise<UploadResponse> => {
  const token = getAuthToken();

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/upload/single`, {
      method: "POST",
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {},
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw {
        message: error.message || "File upload failed",
        status: response.status,
      };
    }

    return await response.json();
  } catch (error: unknown) {
    const err = error as ApiError;
    if (err.message && err.status !== undefined) {
      throw err;
    }
    throw {
      message: "Network error. Please check your connection and try again.",
      status: 0,
    };
  }
};

/**
 * Upload multiple files to S3
 */
export const uploadFiles = async (files: File[]): Promise<UploadResponse> => {
  const token = getAuthToken();

  try {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await fetch(`${API_BASE_URL}/upload/multiple`, {
      method: "POST",
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {},
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw {
        message: error.message || "Files upload failed",
        status: response.status,
      };
    }

    return await response.json();
  } catch (error: unknown) {
    const err = error as ApiError;
    if (err.message && err.status !== undefined) {
      throw err;
    }
    throw {
      message: "Network error. Please check your connection and try again.",
      status: 0,
    };
  }
};
