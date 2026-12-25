import { apiClient } from '@/lib/api-client'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface AuthUserInfo {
  id: string
  name: string
  email: string
}

export interface LoginResponse {
  user: AuthUserInfo
}

export interface RegisterResponse {
  message: string
}

/**
 * Signs in against the .NET Web API cookie-auth endpoint.
 */
export async function loginWithCookies(
  payload: LoginRequest
): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>(
    '/api/auth/login',
    payload
  )
  return data
}

export async function register(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  const { data } = await apiClient.post<RegisterResponse>(
    '/api/auth/register',
    payload
  )
  return data
}

/**
 * Fetches the currently authenticated user from /api/auth/me.
 */
export async function fetchCurrentUser(): Promise<AuthUserInfo> {
  const { data } = await apiClient.get<AuthUserInfo>('/api/auth/me')
  return data
}

/**
 * Signs out and clears the server-side authentication cookie.
 */
export async function logoutFromServer(): Promise<void> {
  await apiClient.post('/api/auth/logout')
}
