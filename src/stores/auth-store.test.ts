import { beforeEach, describe, expect, it, vi } from 'vitest'

const fetchCurrentUserMock = vi.fn()

vi.mock('@/lib/auth-api', () => ({
  fetchCurrentUser: (...args: unknown[]) => fetchCurrentUserMock(...args),
}))

async function importAuthStore() {
  const { useAuthStore } = await import('./auth-store')
  return useAuthStore
}

const sampleUser = {
  id: 'user-1',
  name: 'Example User',
  email: 'user@example.com',
}

describe('useAuthStore', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetModules()
  })

  it('starts uninitialized with null user', async () => {
    const useAuthStore = await importAuthStore()

    expect(useAuthStore.getState().auth.user).toBeNull()
    expect(useAuthStore.getState().auth.isInitialized).toBe(false)
  })

  it('updates the signed-in user via setUser and marks initialized', async () => {
    const useAuthStore = await importAuthStore()

    useAuthStore.getState().auth.setUser({ ...sampleUser })

    expect(useAuthStore.getState().auth.user).toEqual(sampleUser)
    expect(useAuthStore.getState().auth.isInitialized).toBe(true)
  })

  it('checkSession populates user when /manage/info succeeds', async () => {
    fetchCurrentUserMock.mockResolvedValueOnce(sampleUser)
    const useAuthStore = await importAuthStore()

    const user = await useAuthStore.getState().auth.checkSession()

    expect(user).toEqual(sampleUser)
    expect(useAuthStore.getState().auth.user).toEqual(sampleUser)
    expect(useAuthStore.getState().auth.isInitialized).toBe(true)
  })

  it('checkSession sets user to null when /manage/info fails', async () => {
    fetchCurrentUserMock.mockRejectedValueOnce(new Error('401'))
    const useAuthStore = await importAuthStore()

    const user = await useAuthStore.getState().auth.checkSession()

    expect(user).toBeNull()
    expect(useAuthStore.getState().auth.user).toBeNull()
    expect(useAuthStore.getState().auth.isInitialized).toBe(true)
  })

  it('reset clears user and keeps initialized', async () => {
    const useAuthStore = await importAuthStore()
    useAuthStore.getState().auth.setUser({ ...sampleUser })

    useAuthStore.getState().auth.reset()

    expect(useAuthStore.getState().auth.user).toBeNull()
    expect(useAuthStore.getState().auth.isInitialized).toBe(true)
  })
})
