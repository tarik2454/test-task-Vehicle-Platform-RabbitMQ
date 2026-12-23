function getHost() {
  return typeof window !== 'undefined' ? window.location.hostname : 'localhost';
}

function getBaseUrl(port: 4001 | 4002) {
  const origin =
    port === 4001
      ? process.env.NEXT_PUBLIC_USER_API_URL
      : process.env.NEXT_PUBLIC_VEHICLE_API_URL;
  if (origin) return origin.replace(/\/+$/, '');
  return `http://${getHost()}:${port}`;
}

type TRequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
};

async function request<T>(
  port: 4001 | 4002,
  path: string,
  { method = 'GET', body }: TRequestOptions = {}
): Promise<T> {
  const response = await fetch(`${getBaseUrl(port)}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const userRequest = <T>(path: string, options?: TRequestOptions) =>
  request<T>(4001, path, options);

export const vehicleRequest = <T>(path: string, options?: TRequestOptions) =>
  request<T>(4002, path, options);
