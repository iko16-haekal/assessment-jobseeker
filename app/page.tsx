"use client"

import { useEffect, useState } from "react"
import { useUserStore } from "@/store/useUserStore"
import { UserCard } from "@/components/user-card"
import { UserForm } from "@/components/user-form"
import { DeleteConfirmation } from "@/components/delete-confirmation"
import { Alert } from "@/components/pure-ui/alert"
import { Skeleton } from "@/components/pure-ui/skeleton"
import type { User, UserFormData } from "@/types"
import Link from "next/link"
import { useToast } from "@/components/toast-provider"

export default function UsersPage() {
  const {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  } = useUserStore()
  const { toast } = useToast()
  const [formOpen, setFormOpen] = useState(false)
  const [isLoadingDelete, setIsLoadingDelete] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [userToDelete, setUserToDelete] = useState<number | null>(null)
  const [formMode, setFormMode] = useState<"create" | "edit">("create")

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleCreate = () => {
    setSelectedUser(null)
    setFormMode("create")
    setFormOpen(true)
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setFormMode("edit")
    setFormOpen(true)
  }

  const handleDeleteClick = (id: number) => {
    setUserToDelete(id)
    setDeleteOpen(true)
  }

  const handleDeleteConfirm = async () => {
    setIsLoadingDelete(true)
    if (userToDelete) {
      try {
        await deleteUser(userToDelete)
        toast({
          title: "User deleted",
          description: "The user has been successfully deleted.",
        })
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete user. Please try again.",
          variant: "destructive",
        })
      }

      setIsLoadingDelete(false)
      setDeleteOpen(false)
      setUserToDelete(null)
    }
  }

  const handleFormSubmit = async (data: UserFormData) => {
    try {
      if (formMode === "create") {
        await createUser(data)
        toast({
          title: "User created",
          description: "The user has been successfully created.",
        })
      } else if (selectedUser) {
        await updateUser(selectedUser.id, data)
        toast({
          title: "User updated",
          description: "The user has been successfully updated.",
        })
      }
    } catch (error) {
      throw error
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              User Management
            </h1>
            <p className="text-gray-600 mt-1">
              Manage users with full CRUD operations
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/posts"
              className="px-4 py-2 border rounded-lg hover:bg-white transition-colors font-medium"
            >
              View Posts
            </Link>
            <button
              onClick={handleCreate}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium cursor-pointer"
            >
              Add User
            </button>
          </div>
        </div>

        {error && <Alert variant="destructive">{error}</Alert>}

        {loading && users.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-lg" />
            ))}
          </div>
        )}

        {!loading && users.length === 0 && !error && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No users found</h3>
            <p className="text-gray-600 mb-4">
              Get started by creating your first user
            </p>
            <button
              onClick={handleCreate}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Add User
            </button>
          </div>
        )}

        {users.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}

        <UserForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          onSubmit={handleFormSubmit}
          user={selectedUser}
          mode={formMode}
        />

        <DeleteConfirmation
          open={deleteOpen}
          isLoading={isLoadingDelete}
          onClose={() => setDeleteOpen(false)}
          onConfirm={handleDeleteConfirm}
          title="Are you sure?"
          description="This action cannot be undone. This will permanently delete the user from the system."
        />
      </div>
    </div>
  )
}
