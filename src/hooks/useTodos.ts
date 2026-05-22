import type { Todo } from "@/types/todo";
import { useCallback, useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}?_limit=50`);
      if (!response.ok) {
        throw new Error(`Failed to fetch todos: ${response.statusText}`);
      }
      const data = await response.json();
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

  const deleteTodo = useCallback(async (id: number) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }, []);

  const updateTodo = useCallback(
    async (id: number, updatedFields: Partial<Todo>) => {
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
      id: Date.now(),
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
