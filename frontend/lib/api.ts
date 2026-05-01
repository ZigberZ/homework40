const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    credentials: 'include', // обязательно для cookies
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'Ошибка запроса')
  }

  return response.json()
}

export const api = {
  auth: {
    register: (data: { name: string; email: string; password: string }) =>
      apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    login: (data: { email: string; password: string }) =>
      apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    refresh: () =>
      apiRequest('/auth/refresh', {
        method: 'POST',
      }),
    
    logout: () =>
      apiRequest('/auth/logout', {
        method: 'POST',
      }),
    
    me: () =>
      apiRequest('/auth/me', {
        method: 'GET',
      }),
  },
  
  boards: {
    getAll: () =>
      apiRequest('/boards', {
        method: 'GET',
      }),
    
    create: (data: { title: string }) =>
      apiRequest('/boards', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    getById: (id: string) =>
      apiRequest(`/boards/${id}`, {
        method: 'GET',
      }),
    
    update: (id: string, data: { title: string }) =>
      apiRequest(`/boards/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    
    delete: (id: string) =>
      apiRequest(`/boards/${id}`, {
        method: 'DELETE',
      }),
  },
  
  tasks: {
    getAll: () =>
      apiRequest('/tasks', {
        method: 'GET',
      }),
    
    create: (data: { title: string; description?: string; status: string; boardId: string }) =>
      apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    
    update: (id: string, data: { title?: string; description?: string; status?: string }) =>
      apiRequest(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    
    delete: (id: string) =>
      apiRequest(`/tasks/${id}`, {
        method: 'DELETE',
      }),
  },
}
