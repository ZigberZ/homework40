export interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

export interface Board {
  id: string;
  title: string;
  createdAt: string;
  ownerId: string;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  boardId: string;
  userId: string;
  createdAt: string;
  board?: Board;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}
