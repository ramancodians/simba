import axiosInstance from "./axiosInstance";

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
 * Upload API functions
 */
export const uploadApi = {
  /**
   * Upload a single file to S3
   */
  uploadSingle: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axiosInstance.post("/upload/single", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  /**
   * Upload multiple files to S3
   */
  uploadMultiple: async (files: File[]): Promise<UploadResponse> => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    const response = await axiosInstance.post("/upload/multiple", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
};
