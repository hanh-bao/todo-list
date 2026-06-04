import type { Todo } from "@/types/todo";
import "./todoItem.css";
import { Check, CheckCircle2, Circle, Pencil, Trash2, X } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "../ui/button";

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, updatedFields: Partial<Todo>) => Promise<void>;
}

export function TodoItem({ todo, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleDelete = useCallback(async () => {
    await onDelete(todo.id);
  }, [todo.id, onDelete]);

  const handleToggleComplete = useCallback(async () => {
    await onUpdate(todo.id, { completed: !todo.completed });
  }, [todo.id, onUpdate, todo.completed]);

  const handleSaveEdit = useCallback(async () => {
    await onUpdate(todo.id, { title: editTitle.trim() });
    setIsEditing(false);
  }, [todo.id, onUpdate, editTitle]);

  const handleCancelEdit = useCallback(() => {
    setEditTitle(todo.title);
    setIsEditing(false);
  }, [todo.title]);

  if (isEditing) {
    return (
      <article className="todo-item todo-item--editing">
        <div className="todo-item__edit-container">
          <label
            htmlFor={`edit-title-${todo.id}`}
            className="todo-item__edit-label"
          >
            Edit Todo Title
          </label>
          <textarea
            id={`edit-title-${todo.id}`}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="todo-item__edit-textarea"
            autoFocus
            rows={3}
            placeholder="Enter todo title..."
          />
        </div>
        <div className="todo-item__edit-footer">
          <Button
            onClick={handleCancelEdit}
            className="todo-item__edit-btn todo-item__edit-btn--cancel"
            aria-label="Cancel editing"
          >
            <X className="h-4 w-4" />
            <span>Cancel</span>
          </Button>
          <Button
            onClick={handleSaveEdit}
            disabled={!editTitle.trim()}
            className="todo-item__edit-btn todo-item__edit-btn--save"
            aria-label="Save changes"
          >
            <Check className="h-4 w-4" />
            <span>Save</span>
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`todo-item ${todo.completed ? "todo-item--completed" : ""}`}
    >
      <div className="todo-item__header">
        <div className="todo-item__checkbox-wrapper">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggleComplete}
            className="todo-item__checkbox"
            aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
          />
          <h3
            className={`todo-item__title ${todo.completed ? "todo-item__title--completed" : ""}`}
          >
            {todo.title}
          </h3>
        </div>

        <div className="todo-item__actions">
          <Button
            className="todo-item__action-btn"
            onClick={() => setIsEditing(true)}
            aria-label={`Edit "${todo.title}"`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            className="todo-item__action-btn todo-item__action-btn--delete"
            onClick={handleDelete}
            aria-label={`Delete "${todo.title}"`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="todo-item__status">
        {todo.completed ? (
          <span className="todo-item__badge todo-item__badge--completed">
            <CheckCircle2 className="h-3 w-3" />
            Completed
          </span>
        ) : (
          <span className="todo-item__badge todo-item__badge--pending">
            <Circle className="h-3 w-3" />
            Pending
          </span>
        )}
      </div>
    </article>
  );
}
