import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api'),
  timeout: 70_000,
});

export const summarizeNotes = async ({ mode, text, file, difficulty }) => {
  if (mode === 'pdf') {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('difficulty', difficulty);

    const response = await api.post('/summarize', formData);
    return response.data;
  }

  const response = await api.post('/summarize', {
    text,
    difficulty,
  });

  return response.data;
};
