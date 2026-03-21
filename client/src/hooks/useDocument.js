import { useState } from "react";
import { uploadDocument } from "../services/api";

export const useDocument = () => {
  const [docName, setDocName] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const upload = async ({ file, text }, onSuccess) => {
    setUploading(true);
    setError(null);

    try {
      await uploadDocument({ file, text });

      // 👇 set proper name
      if (file) {
        setDocName(file.name);
      } else {
        setDocName("Manual Text");
      }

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
