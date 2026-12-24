import { env } from "@/lib/env";

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

type ApiClientOptions = RequestInit & { token?: string | null };

export async function apiClient<T>(path: string, options: ApiClientOptions = {}): Promise<T> {
  const { token, ...init } = options;
  const url = new URL(path.replace(/^\//, ""), `${env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/`);
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("Accept", "application/json");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, { ...init, headers });
  } catch {
    throw new ApiError("Unable to reach the API. Check your connection and try again.", 0);
  }

  const rawBody = await response.text();
  let body: unknown;
  if (rawBody) {
    try {
      body = JSON.parse(rawBody) as unknown;
    } catch {
      body = rawBody;
    }
  }

  if (!response.ok) {
    const bodyMessage =
      typeof body === "object" && body !== null && "message" in body
        ? (body as { message?: unknown }).message
        : undefined;
    const bodyCode =
      typeof body === "object" &&
      body !== null &&
      "code" in body &&
      typeof (body as { code?: unknown }).code === "string"
        ? (body as { code: string }).code
        : undefined;
    const message =
      typeof bodyMessage === "string"
        ? bodyMessage
        : `Request failed with status ${response.status}.`;
    throw new ApiError(message, response.status, bodyCode);
  }

  if (body === undefined) {
    throw new ApiError("The API returned an empty response.", response.status);
  }
  return body as T;
}
