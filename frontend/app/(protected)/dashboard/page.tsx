'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Board, User } from '@/lib/auth'
import { api } from '@/lib/api'
import BoardCard from '@/components/BoardCard'
import { Plus } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [boards, setBoards] = useState<Board[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newBoardTitle, setNewBoardTitle] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    fetchUserData()
    fetchBoards()
  }, [])

  const fetchUserData = async () => {
    try {
      const userData = await api.auth.me() as User
      setUser(userData)
    } catch (error) {
      console.error('Failed to fetch user data:', error)
      router.push('/login')
    }
  }

  const fetchBoards = async () => {
    try {
      const boardsData = await api.boards.getAll() as Board[]
      setBoards(boardsData)
    } catch (error) {
      console.error('Failed to fetch boards:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateBoard = async () => {
    if (!newBoardTitle.trim()) return

    setIsCreating(true)
    try {
      const newBoard = await api.boards.create({ title: newBoardTitle }) as Board
      setBoards(prev => [...prev, newBoard])
      setNewBoardTitle('')
      setShowCreateForm(false)
    } catch (error) {
      console.error('Failed to create board:', error)
    } finally {
      setIsCreating(false)
    }
  }

  const handleDeleteBoard = async (boardId: string) => {
    try {
      await api.boards.delete(boardId)
      setBoards(prev => prev.filter(board => board.id !== boardId))
    } catch (error) {
      console.error('Failed to delete board:', error)
    }
  }

  const handleEditBoard = async (boardId: string, currentTitle: string) => {
    const newTitle = prompt('Введите новое название доски:', currentTitle)
    if (newTitle && newTitle.trim() && newTitle !== currentTitle) {
      try {
        const updatedBoard = await api.boards.update(boardId, { title: newTitle }) as Board
        setBoards(prev => prev.map(board => 
          board.id === boardId ? updatedBoard : board
        ))
      } catch (error) {
        console.error('Failed to update board:', error)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Доски задач</h1>
        <p className="mt-1 text-sm text-gray-600">
          Управляйте вашими проектами и задачами
        </p>
      </div>

      {user?.role === 'ADMIN' && (
        <div className="mb-6">
          {!showCreateForm ? (
            <button
              onClick={() => setShowCreateForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              Создать доску
            </button>
          ) : (
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={newBoardTitle}
                  onChange={(e) => setNewBoardTitle(e.target.value)}
                  placeholder="Название доски"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <button
                  onClick={handleCreateBoard}
                  disabled={isCreating || !newBoardTitle.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {isCreating ? 'Создание...' : 'Создать'}
                </button>
                <button
                  onClick={() => {
                    setShowCreateForm(false)
                    setNewBoardTitle('')
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                >
                  Отмена
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {boards.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500">
            {user?.role === 'ADMIN' 
              ? 'У вас пока нет досок. Создайте первую доску для начала работы.'
              : 'У вас пока нет досок. Обратитесь к администратору для создания досок.'
            }
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              currentUserRole={user?.role || 'USER'}
              onDelete={handleDeleteBoard}
              onEdit={handleEditBoard}
            />
          ))}
        </div>
      )}
    </div>
  )
}
