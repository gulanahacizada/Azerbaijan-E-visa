import { useState, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';
import { STORAGE_KEYS } from '../utils/constants';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiOptions {
  baseURL?: string;
}

function useApi<T = any>(options: UseApiOptions = {}) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const axiosInstance = axios.create({
    baseURL: options.baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const request = useCallback(
    async (method: AxiosRequestConfig['method'], endpoint: string, data?: any, config: AxiosRequestConfig = {}) => {
      setState({ data: null, loading: true, error: null });
      const lang = localStorage.getItem(STORAGE_KEYS.LANGUAGE) || 'en';
      const token = sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)?.replace(/"/g, '');

      try {
        const response = await axiosInstance(endpoint, {
          method,
          data,
          headers: {
            'Accept-Language': lang,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...config.headers,
          },
          ...config,
        });

        setState({ data: response.data, loading: false, error: null });
        return response.data;
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
        setState({ data: null, loading: false, error: errorMessage });
        return null;
      }
    },
    [axiosInstance]
  );

  const get = useCallback((endpoint: string, config: AxiosRequestConfig = {}) => request('GET', endpoint, undefined, config), [request]);
  const post = useCallback((endpoint: string, data?: any, config: AxiosRequestConfig = {}) => request('POST', endpoint, data, config), [request]);
  const put = useCallback((endpoint: string, data?: any, config: AxiosRequestConfig = {}) => request('PUT', endpoint, data, config), [request]);
  const patch = useCallback((endpoint: string, data?: any, config: AxiosRequestConfig = {}) => request('PATCH', endpoint, data, config), [request]);
 const del = useCallback(
  (endpoint: string, data?: any, config: AxiosRequestConfig = {}) =>
    request('DELETE', endpoint, data, config),
  [request]
);


  return {
    ...state,
    get,
    post,
    put,
    patch,
    del,
  };
}

export default useApi;
