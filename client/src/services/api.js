import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await axios.post(`${BASE_URL}/extract/split`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const sendMessage = async (query, history = []) => {
  const res = await axios.post(`${BASE_URL}/conversation/chat`, {
    query,
    history,
  });
  return res.data;
};