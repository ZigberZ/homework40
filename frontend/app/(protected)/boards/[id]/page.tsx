'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Board, User, Task } from '@/lib/auth'
import { api } from '@/lib/api'
import TaskCard from '@/components/TaskCard'
import { Plus, ArrowLeft } from 'lucide-react'

export default function BoardPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [board, setBoard] = useState<Board | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    status: 'TODO' as Task['status']
  })
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    fetchUserData()
    fetchBoard()
  }, [params.id])

  const fetchUserData = async () => {
    try {
      const userData = await api.auth.me() as User
      setUser(userData)
    } catch (error) {
      console.error('Failed to fetch user data:', error)
      router.push('/login')
    }
  }

  const fetchBoard = async () => {
    try {
      const boardData = await api.boards.getById(params.id) as Board
      setBoard(boardData)
    } catch (error) {
      console.error('Failed to fetch board:', error)
      router.push('/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateTask = async () => {
    if (!newTask.title.trim() || !board) return

    setIsCreating(true)
    try {
      const taskData = {
        ...newTask,
        boardId: board.id
      }
      const createdTask = await api.tasks.create(taskData) as Task
      setBoard(prev => prev ? {
        ...prev,
        tasks: [...prev.tasks, createdTask]
      } : null)
      setNewTask({ title: '', description: '', status: 'TODO' })
      setShowCreateForm(false)
    } catch (error) {
      console.error('Failed to create task:', error)
    } finally {
      setIsCreating(false)
    }
  }

  const handleDeleteTask = async (taskId: string) => {
    try {
      await api.tasks.delete(taskId)
      setBoard(prev => prev ? {
        ...prev,
        tasks: prev.tasks.filter(task => task.id !== taskId)
      } : null)
    } catch (error) {
      console.error('Failed to delete task:', error)
    }
  }

  const handleEditTask = async (taskId: string, taskData: Partial<Task>) => {
    try {
      const updatedTask = await api.tasks.update(taskId, taskData) as Task
      setBoard(prev => prev ? {
        ...prev,
        tasks: prev.tasks.map(task => 
          task.id === taskId ? updatedTask : task
        )
      } : null)
    } catch (error) {
      console.error('Failed to update task:', error)
    }
  }

  const handleStatusChange = async (taskId: string, status: Task['status']) => {
    try {
      const updatedTask = await api.tasks.update(taskId, { status }) as Task
      setBoard(prev => prev ? {
        ...prev,
        tasks: prev.tasks.map(task => 
          task.id === taskId ? updatedTask : task
        )
      } : null)
    } catch (error) {
      console.error('Failed to update task status:', error)
    }
  }

  const getTasksByStatus = (status: Task['status']) => {
    return board?.tasks.filter(task => task.status === status) || []
  }

  const statusColumns = [
    { status: 'TODO' as Task['status'], title: 'К выполнению', color: 'bg-gray-50' },
    { status: 'IN_PROGRESS' as Task['status'], title: 'В процессе', color: 'bg-blue-50' },
    { status: 'DONE' as Task['status'], title: 'Выполнено', color: 'bg-green-50' }
  ]

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!board) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">Доска не найдена</div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Назад
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{board.title}</h1>
        </div>
        
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Всего задач: {board.tasks.length}
          </p>
          
          <button
            onClick={() => setShowCreateForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Создать задачу
          </button>
        </div>
      </div>

      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <h3 className="text-lg font-medium mb-4">Новая задача</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Название задачи
              </label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Введите название задачи"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Описание (необязательно)
              </label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Введите описание задачи"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Статус
              </label>
              <select
                value={newTask.status}
                onChange={(e) => setNewTask(prev => ({ ...prev, status: e.target.value as Task['status'] }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="TODO">К выполнению</option>
                <option value="IN_PROGRESS">В процессе</option>
                <option value="DONE">Выполнено</option>
              </select>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={handleCreateTask}
                disabled={isCreating || !newTask.title.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {isCreating ? 'Создание...' : 'Создать'}
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false)
                  setNewTask({ title: '', description: '', status: 'TODO' })
                }}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statusColumns.map(column => (
          <div key={column.status} className={`${column.color} rounded-lg p-4`}>
            <h3 className="font-medium text-gray-900 mb-4">{column.title}</h3>
            <div className="space-y-3">
              {getTasksByStatus(column.status).map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  currentUserRole={user?.role || 'USER'}
                  currentUserId={user?.id || ''}
                  onDelete={handleDeleteTask}
                  onEdit={handleEditTask}
                  onStatusChange={handleStatusChange}
                />
              ))}
              {getTasksByStatus(column.status).length === 0 && (
                <div className="text-center py-8 text-gray-500 text-sm">
                  Нет задач в этой колонке
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
