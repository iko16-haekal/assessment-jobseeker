"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useUserStore } from "@/store/useUserStore"
import { usePostStore } from "@/store/usePostStore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card"
import { Alert } from "@/components/alert"
import { Skeleton } from "@/components/skeleton"
import { Select } from "@/components/select"
import Link from "next/link"

export default function PostsPage() {
  const searchParams = useSearchParams()
  const userIdParam = searchParams.get("userId")

  const {
    users,
    loading: usersLoading,
    error: usersError,
    fetchUsers,
  } = useUserStore()
  const {
    posts,
    selectedUserId,
    loading: postsLoading,
    error: postsError,
    fetchPostsByUser,
    setSelectedUserId,
  } = usePostStore()

  const [initialLoad, setInitialLoad] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  useEffect(() => {
    if (userIdParam && users.length > 0 && initialLoad) {
      const userId = Number.parseInt(userIdParam)
      if (!isNaN(userId)) {
        setSelectedUserId(userId)
        fetchPostsByUser(userId)
        setInitialLoad(false)
      }
    }
  }, [userIdParam, users, initialLoad, fetchPostsByUser, setSelectedUserId])

  const handleUserSelect = (userId: string) => {
    const id = Number.parseInt(userId)
    setSelectedUserId(id)
    fetchPostsByUser(id)
  }

  const selectedUser = users.find((u) => u.id === selectedUserId)

  const userOptions = users.map((user) => ({
    value: user.id.toString(),
    label: `${user.name} (@${user.username})`,
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Posts</h1>
            <p className="text-gray-600 mt-1">View posts by selecting a user</p>
          </div>
          <Link
            href="/"
            className="px-4 py-2 border rounded-lg hover:bg-white transition-colors font-medium"
          >
            Back to Users
          </Link>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Select User</CardTitle>
          </CardHeader>
          <CardContent>
            {usersLoading ? (
              <Skeleton className="h-10 w-full" />
            ) : usersError ? (
              <Alert variant="destructive">{usersError}</Alert>
            ) : (
              <Select
                value={selectedUserId?.toString()}
                onValueChange={handleUserSelect}
                placeholder="Choose a user to view their posts"
                options={userOptions}
              />
            )}
          </CardContent>
        </Card>

        {selectedUser && (
          <Card className="mb-6 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-semibold text-lg">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedUser.name}</h3>
                  <p className="text-sm text-gray-600">
                    @{selectedUser.username} • {selectedUser.email}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {postsError && <Alert variant="destructive">{postsError}</Alert>}

        {postsLoading && (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-32 w-full rounded-lg" />
            ))}
          </div>
        )}

        {!selectedUserId && !postsLoading && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No user selected</h3>
            <p className="text-gray-600">
              Please select a user from the dropdown above to view their posts
            </p>
          </div>
        )}

        {selectedUserId && !postsLoading && posts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No posts found</h3>
            <p className="text-gray-600">
              This user has not created any posts yet
            </p>
          </div>
        )}

        {posts.length > 0 && (
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{post.body}</p>
                  <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm text-gray-500">
                    <span>Post ID: {post.id}</span>
                    <span>User ID: {post.userId}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
