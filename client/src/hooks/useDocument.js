import { useState } from "react";
import { uploadDocument } from "../services/api";

export const useDocument = () => {
  const [docName, setDocName] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const upload = async (file, onSuccess) => {
    setUploading(true);
    setError(null);
    try {
      await uploadDocument(file);
      setDocName(file.name);
      if (onSuccess) onSuccess();
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const clear = () => {
    setDocName(null);
    setError(null);
  };

  return { docName, uploading, error, upload, clear };
};
