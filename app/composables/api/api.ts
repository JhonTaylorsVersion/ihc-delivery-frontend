// app/composables/api/api.ts

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// Tipo permitido para body
type RequestBody = Record<string, any> | BodyInit | null | undefined;

interface RequestOptions<B extends RequestBody = RequestBody> {
  params?: Record<string, any>;
  body?: B;
  headers?: Record<string, string>;
  baseURLOverride?: string;
}

export const useApi = () => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase as string;

  const request = async <T, B extends RequestBody = RequestBody>(
    method: HttpMethod,
    endpoint: string,
    options: RequestOptions<B> = {}
  ): Promise<T> => {
    const { params, body, headers, baseURLOverride } = options;

    try {
      return await $fetch<T>(endpoint, {
        method,
        baseURL: baseURLOverride || apiBase,
        params,
        body,
        headers,
      });
    } catch (error) {
      console.error(`API ${method} error:`, error);
      throw error;
    }
  };

  const get = async <T>(
    endpoint: string,
    options: Omit<RequestOptions, "body"> = {}
  ): Promise<T> => {
    return await request<T>("GET", endpoint, options);
  };

  const post = async <T, B extends RequestBody = RequestBody>(
    endpoint: string,
    body?: B,
    options: Omit<RequestOptions<B>, "body"> = {}
  ): Promise<T> => {
    return await request<T, B>("POST", endpoint, {
      ...options,
      body,
    });
  };

  const put = async <T, B extends RequestBody = RequestBody>(
    endpoint: string,
    body?: B,
    options: Omit<RequestOptions<B>, "body"> = {}
  ): Promise<T> => {
    return await request<T, B>("PUT", endpoint, {
      ...options,
      body,
    });
  };

  const patch = async <T, B extends RequestBody = RequestBody>(
    endpoint: string,
    body?: B,
    options: Omit<RequestOptions<B>, "body"> = {}
  ): Promise<T> => {
    return await request<T, B>("PATCH", endpoint, {
      ...options,
      body,
    });
  };

  const del = async <T, B extends RequestBody = RequestBody>(
    endpoint: string,
    body?: B,
    options: Omit<RequestOptions<B>, "body"> = {}
  ): Promise<T> => {
    return await request<T, B>("DELETE", endpoint, {
      ...options,
      body,
    });
  };

  return {
    request,
    get,
    post,
    put,
    patch,
    delete: del,
  };
};
