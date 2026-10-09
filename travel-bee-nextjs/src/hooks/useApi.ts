// src/hooks/useApi.js
import { useState, useEffect } from 'react';

export function useApi(apiFunction, immediate = true, initialParams = null) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = async (params = initialParams) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiFunction(params);
      setData(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, []);

  return { data, isLoading, error, execute, setData };
}