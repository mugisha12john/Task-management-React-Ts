

export const ACTIONS = {
  ADD_TODO: "add",
  DELETE_TODO: "delete",
  CHECK_TODO: "check",
} as const;

export interface Todo {
  id: number;
  name: string;
  completed: boolean;
}

export interface ListTodo {
  name: string;
  completed: boolean;
}

export type Action =
  | { type: typeof ACTIONS.ADD_TODO; payload: { name: string } }
  | { type: typeof ACTIONS.CHECK_TODO; payload: { id: number } }
  | { type: typeof ACTIONS.DELETE_TODO; payload: { id: number } };


