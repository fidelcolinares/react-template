import { create } from 'zustand'
import { fetchCurrentUser, type AuthUserInfo } from '@/lib/auth-api'

export type AuthUser = AuthUserInfo

interface AuthState {
  auth: {
    user: AuthUser | null
    isInitialized: boolean
    setUser: (user: AuthUser | null) => void
    checkSession: () => Promise<AuthUser | null>
    reset: () => void
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  auth: {
    user: null,
    isInitialized: false,
    setUser: (user) =>
      set((state) => ({
        ...state,
        auth: { ...state.auth, user, isInitialized: true },
      })),
    checkSession: async () => {
      try {
        const user = await fetchCurrentUser()
        set((state) => ({
          ...state,
          auth: { ...state.auth, user, isInitialized: true },
        }))
        return user
      } catch {
        set((state) => ({
          ...state,
          auth: { ...state.auth, user: null, isInitialized: true },
        }))
        return null
      }
    },
    reset: () =>
      set((state) => ({
        ...state,
        auth: { ...state.auth, user: null, isInitialized: true },
      })),
  },
}))
