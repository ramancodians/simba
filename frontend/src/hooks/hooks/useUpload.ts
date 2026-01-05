import { useMutation } from "@tanstack/react-query";
import { uploadApi } from "../apis/uploadApi";

/**
 * Hook for uploading a single file
 */
export const useUploadSingle = () => {
  return useMutation({
    mutationFn: (file: File) => uploadApi.uploadSingle(file),
  });
};

/**
 * Hook for uploading multiple files
 */
export const useUploadMultiple = () => {
  return useMutation({
    mutationFn: (files: File[]) => uploadApi.uploadMultiple(files),
  });
};
