import type { Todo } from "@/types/todo";
import { useCallback, useEffect, useState } from "react";
import { API_URL, TODO_LIMIT } from "@/config/constants";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}?_limit=${TODO_LIMIT}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch todos: ${response.statusText}`);
      }
      const data: Todo[] = await response.json();
      setTodos(data);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const deleteTodo = useCallback(async (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }, []);

  const updateTodo = useCallback(
    async (id: string, updatedFields: Partial<Todo>) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id ? { ...todo, ...updatedFields } : todo,
        ),
      );
    },
    [],
  );

  const addTodo = useCallback(async (title: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      userId: 1,
      title,
      completed: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  }, []);

  return {
    todos,
    loading,
    error,
    refetch: fetchTodos,
    deleteTodo,
    updateTodo,
    addTodo,
  };
}
