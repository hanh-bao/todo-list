import { PAGINATION_ELLIPSIS, TODOS_PER_PAGE } from "@/config/constants";
import type { Todo } from "@/types/todo";
import { useEffect, useMemo, useState } from "react";

export function usePagination(todos: Todo[], searchQuery: string) {
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTodos = useMemo(() => {
    if (!searchQuery.trim()) {
      return todos;
    }
    return todos.filter((todo) =>
      todo.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, todos]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTodos.length / TODOS_PER_PAGE),
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const paginatedTodos = useMemo(() => {
    const startIndex = (currentPage - 1) * TODOS_PER_PAGE;
    return filteredTodos.slice(startIndex, startIndex + TODOS_PER_PAGE);
  }, [currentPage, filteredTodos]);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push(PAGINATION_ELLIPSIS);
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push(PAGINATION_ELLIPSIS);
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push(PAGINATION_ELLIPSIS);
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push(PAGINATION_ELLIPSIS);
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return {
    currentPage,
    totalPages,
    paginatedTodos,
    filteredTodos,
    getPageNumbers,
    handlePageChange,
  };
}
