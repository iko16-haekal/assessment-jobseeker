"use client"

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/pure-ui/card"
import type { User as UserType } from "@/types"
import Link from "next/link"

interface UserCardProps {
  user: UserType
  onEdit: (user: UserType) => void
  onDelete: (id: number) => void
}

export function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-lg">{user.name}</h3>
            <span className="text-sm text-gray-600">@{user.username}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium">Email:</span>
          <span className="truncate">{user.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium">Phone:</span>
          <span>{user.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium">Website:</span>
          <span className="truncate">{user.website}</span>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-2">
        <button
          onClick={() => onEdit(user)}
          className="flex-1 px-3 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
        >
          Edit
        </button>
        <Link
          href={`/posts?userId=${user.id}`}
          className="flex-1 px-3 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-center"
        >
          Posts
        </Link>
        <button
          onClick={() => onDelete(user.id)}
          className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium cursor-pointer"
        >
          Delete
        </button>
      </CardFooter>
    </Card>
  )
}
