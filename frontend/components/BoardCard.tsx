'use client'

import { useRouter } from 'next/navigation'
import { Board } from '@/lib/auth'
import { Trash2, Edit } from 'lucide-react'
import { useState } from 'react'

interface BoardCardProps {
  board: Board
  currentUserRole: 'USER' | 'ADMIN'
  onDelete?: (id: string) => void
  onEdit?: (id: string, title: string) => void
}

export default function BoardCard({ board, currentUserRole, onDelete, onEdit }: BoardCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Вы уверены, что хотите удалить эту доску?')) {
      return
    }
    
    setIsDeleting(true)
    try {
      if (onDelete) {
        onDelete(board.id)
      }
    } catch (error) {
      console.error('Delete error:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleEdit = () => {
    if (onEdit) {
      onEdit(board.id, board.title)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 
          className="text-lg font-medium text-gray-900 cursor-pointer hover:text-blue-600"
          onClick={() => router.push(`/boards/${board.id}`)}
        >
          {board.title}
        </h3>
        
        {currentUserRole === 'ADMIN' && (
          <div className="flex space-x-2">
            <button
              onClick={handleEdit}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Редактировать"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
              title="Удалить"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Задач: {board.tasks?.length || 0}</span>
        <span>{new Date(board.createdAt).toLocaleDateString('ru-RU')}</span>
      </div>
    </div>
  )
}
