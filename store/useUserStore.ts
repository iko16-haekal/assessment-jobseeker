import { create } from "zustand"
import api from "@/lib/axios"
import type { User } from "@/types"

interface UserState {
  users: User[]
  loading: boolean
  error: string | null
  fetchUsers: () => Promise<void>
  createUser: (user: Omit<User, "id">) => Promise<void>
  updateUser: (id: number, user: Partial<User>) => Promise<void>
  deleteUser: (id: number) => Promise<void>
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null })
    try {
      const response = await api.get<User[]>("/users")
      set({ users: response.data, loading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch users",
        loading: false,
      })
    }
  },

  createUser: async (userData) => {
    set({ loading: true, error: null })
    try {
      const response = await api.post<User>("/users", userData)
      const newUser = { ...response.data, id: Date.now() }
      set({
        users: [...get().users, newUser],
        loading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to create user",
        loading: false,
      })
      throw error
    }
  },

  updateUser: async (id, userData) => {
    set({ loading: true, error: null })
    try {
      const response = await api.put<User>(`/users/${id}`, userData)
      set({
        users: get().users.map((user) => (user.id === id ? { ...user, ...response.data } : user)),
        loading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to update user",
        loading: false,
      })
      throw error
    }
  },

  deleteUser: async (id) => {
    set({ loading: true, error: null })
    try {
      await api.delete(`/users/${id}`)
      set({
        users: get().users.filter((user) => user.id !== id),
        loading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to delete user",
        loading: false,
      })
      throw error
    }
  },
}))
