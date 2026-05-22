import {
  ChevronLeft,
  ChevronRight,
  ListTodo,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { TodoItem } from "./components/TodoItem/TodoItem";
import { useTodos } from "./hooks/useTodos";
import { useMemo, useState } from "react";

const TODOS_PER_PAGE = 6;

function App() {
  const { todos, loading, error, refetch, deleteTodo, updateTodo, addTodo } =
    useTodos();
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoTitle.trim()) {
      await addTodo(newTodoTitle.trim());
      setNewTodoTitle("");
    }
  };

  const filteredTodos = useMemo(() => {
    if (!searchQuery.trim()) {
      return todos;
    }
    return todos.filter((todo) =>
      todo.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, todos]);

  const totalPages = Math.ceil(filteredTodos.length / TODOS_PER_PAGE);
  const paginatedTodos = useMemo(() => {
    const startIndex = (currentPage - 1) * TODOS_PER_PAGE;
    return filteredTodos.slice(startIndex, startIndex + TODOS_PER_PAGE);
  }, [currentPage, filteredTodos]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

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
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <ListTodo className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Todo List
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage your tasks efficiently
                </p>
              </div>
            </div>
            <button
              onClick={refetch}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-secondary/80 disabled:opacity-50"
              aria-label="Refresh todos"
            >
              <RefreshCw
                className={`h-5 w-5 ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </header>

        {/* Add Todo Form */}
        <form onSubmit={handleAddTodo} className="mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={newTodoTitle}
              onChange={(e) => setNewTodoTitle(e.target.value)}
              placeholder="Add a new todo..."
              className="flex-1 rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="New todo title"
            />
            <button
              type="submit"
              disabled={!newTodoTitle.trim()}
              className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              <Plus className="h-5 w-5" />
              <span className="hidden sm:inline">Add Todo</span>
            </button>
          </div>
        </form>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title..."
              className="w-full rounded-xl border border-border bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="Search todos"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span>
            Total:{" "}
            <strong className="text-foreground">{filteredTodos.length}</strong>{" "}
            todos
          </span>
          <span>
            Completed:{" "}
            <strong className="text-primary">
              {filteredTodos.filter((t) => t.completed).length}
            </strong>
          </span>
          <span>
            Pending:{" "}
            <strong className="text-amber-500">
              {filteredTodos.filter((t) => !t.completed).length}
            </strong>
          </span>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-destructive">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredTodos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <ListTodo className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-medium text-foreground">
              No todos found
            </h3>
            <p className="text-muted-foreground">
              {searchQuery
                ? "Try a different search term"
                : "Add your first todo to get started"}
            </p>
          </div>
        )}

        {/* Todo List */}
        {!loading && paginatedTodos.length > 0 && (
          <div className="grid grid-cols-1 gap-4 min-[300px]:grid-cols-1 min-[768px]:grid-cols-2 min-[1024px]:grid-cols-3">
            {paginatedTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <nav
            className="mt-8 flex items-center justify-center gap-1"
            aria-label="Pagination"
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-secondary/80 disabled:opacity-50"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) =>
                page === "..." ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="flex h-10 w-10 items-center justify-center text-muted-foreground"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page as number)}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg font-medium transition-colors ${
                      currentPage === page
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                    aria-label={`Page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                  >
                    {page}
                  </button>
                ),
              )}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground transition-colors hover:bg-secondary/80 disabled:opacity-50"
              aria-label="Next page"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </nav>
        )}

        {/* Page Info */}
        {!loading && totalPages > 1 && (
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Page {currentPage} of {totalPages} ({filteredTodos.length} total
            items)
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
