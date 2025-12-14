import { create } from "zustand"
import api from "@/lib/axios"
import type { Post } from "@/types"

interface PostState {
  posts: Post[]
  selectedUserId: number | null
  loading: boolean
  error: string | null
  setSelectedUserId: (userId: number | null) => void
  fetchPostsByUser: (userId: number) => Promise<void>
}

export const usePostStore = create<PostState>((set) => ({
  posts: [],
  selectedUserId: null,
  loading: false,
  error: null,

  setSelectedUserId: (userId) => {
    set({ selectedUserId: userId })
  },

  fetchPostsByUser: async (userId) => {
    set({ loading: true, error: null })
    try {
      const response = await api.get<Post[]>(`/users/${userId}/posts`)
      set({ posts: response.data, selectedUserId: userId, loading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch posts",
        loading: false,
      })
    }
  },
}))
