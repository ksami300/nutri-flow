import { API_BASE_URL } from "@/lib/api-config";

let refreshPromise: Promise<string> | null = null;
let redirectingToLogin = false;
let lastRefresh: { previousToken: string | null; accessToken: string } | null = null;

const requestPath = (input: RequestInfo | URL): string => {
  const url = input instanceof Request ? input.url : input.toString();
  return new URL(url, typeof window === "undefined" ? "http://localhost" : window.location.origin).pathname;
};

const shouldRefresh = (input: RequestInfo | URL): boolean =>
  !/\/auth\/(?:login|register|refresh-token)(?:\/|$)/.test(requestPath(input)) &&
  !/\/auth\/unsubscribe(?:\/|$)/.test(requestPath(input)) &&
  !/\/public\/share(?:\/|$)/.test(requestPath(input));

const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    const previousToken = localStorage.getItem("token");
    refreshPromise = fetch(`${API_BASE_URL}/auth/refresh-token`, {
      method: "POST",
      credentials: "include",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    })
      .then(async (response) => {
        const result = await response.json();
        const token = result?.data?.token;
        if (!response.ok || typeof token !== "string" || token.length === 0) {
          throw new Error(result?.error || result?.message || "Session refresh failed.");
        }
        localStorage.setItem("token", token);
        lastRefresh = { previousToken, accessToken: token };
        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

const expireSession = (): void => {
  localStorage.removeItem("token");
  document.cookie = "token=; Path=/; Max-Age=0; SameSite=Lax";
  if (!redirectingToLogin) {
    redirectingToLogin = true;
    window.location.href = "/login";
  }
};

export const apiFetch = async (
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> => {
  const source = input instanceof Request ? input : undefined;
  const send = (token?: string) => {
    const headers = new Headers(source?.headers);
    new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    if (token) headers.set("Authorization", `Bearer ${token}`);

    return fetch(source ? source.clone() : input, {
      ...init,
      credentials: init.credentials ?? "include",
      headers,
    });
  };

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const response = await send(token || undefined);
  const currentToken = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (
    response.status !== 401 ||
    typeof window === "undefined" ||
    !shouldRefresh(input)
  ) {
    return response;
  }

  if (currentToken !== token) {
    if (
      lastRefresh?.previousToken === token &&
      lastRefresh.accessToken === currentToken
    ) {
      const retryResponse = await send(currentToken);
      if (retryResponse.status === 401) expireSession();
      return retryResponse;
    }
    return response;
  }

  try {
    const retryResponse = await send(await refreshAccessToken());
    if (retryResponse.status === 401) expireSession();
    return retryResponse;
  } catch (error) {
    expireSession();
    throw error;
  }
};
