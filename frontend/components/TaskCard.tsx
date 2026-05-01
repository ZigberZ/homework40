'use client'

import { Task } from '@/lib/auth'
import { Trash2, Edit } from 'lucide-react'
import { useState } from 'react'

interface TaskCardProps {
  task: Task
  currentUserRole: 'USER' | 'ADMIN'
  currentUserId: string
  onDelete?: (id: string) => void
  onEdit?: (id: string, task: Partial<Task>) => void
  onStatusChange?: (id: string, status: Task['status']) => void
}

const statusColors = {
  TODO: 'bg-gray-100 text-gray-800',
  IN_PROGRESS: 'bg-blue-100 text-blue-800',
  DONE: 'bg-green-100 text-green-800',
}

const statusLabels = {
  TODO: 'К выполнению',
  IN_PROGRESS: 'В процессе',
  DONE: 'Выполнено',
}

export default function TaskCard({ 
  task, 
  currentUserRole, 
  currentUserId,
  onDelete, 
  onEdit, 
  onStatusChange 
}: TaskCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Вы уверены, что хотите удалить эту задачу?')) {
      return
    }
    
    setIsDeleting(true)
    try {
      if (onDelete) {
        onDelete(task.id)
      }
    } catch (error) {
      console.error('Delete error:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleStatusChange = (newStatus: Task['status']) => {
    if (onStatusChange) {
      onStatusChange(task.id, newStatus)
    }
  }

  const canEdit = currentUserRole === 'ADMIN' || task.userId === currentUserId

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-medium text-gray-900">{task.title}</h4>
        
        {canEdit && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit?.(task.id, task)}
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
      
      {task.description && (
        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
      )}
      
      <div className="flex items-center justify-between">
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value as Task['status'])}
          disabled={!canEdit}
          className={`text-xs px-2 py-1 rounded border ${statusColors[task.status]} ${
            canEdit ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'
          }`}
        >
          <option value="TODO">{statusLabels.TODO}</option>
          <option value="IN_PROGRESS">{statusLabels.IN_PROGRESS}</option>
          <option value="DONE">{statusLabels.DONE}</option>
        </select>
        
        <div className="text-xs text-gray-500">
          {task.user?.name}
        </div>
      </div>
    </div>
  )
}
