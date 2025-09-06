import React, { useState } from 'react';
import Todotype from '../app/util/typeCheck';


interface Props {
  todoObj: Todotype;
  onEdit: (id: string, editedTask: string) => void;
  updateStatus: (id: string, newStatus: boolean) => void;
  deleteTodo: (id: string) => void;
}

const Todo = ({ todoObj, onEdit, updateStatus, deleteTodo }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(todoObj.task);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onEdit(todoObj.id, editedTask);
      setIsEditing(false);
    } else if (e.key === 'Escape') {
      setEditedTask(todoObj.task);
      setIsEditing(false);
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) =>
        e.dataTransfer.setData('text/plain', todoObj.id)
      }
      className="flex items-center justify-between p-2
       bg-pink-500 rounded shadow "
    >
      {isEditing ? (
        <input
          type="text"
          value={editedTask}
          onChange={(e) => setEditedTask(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 mr-2"
        />
      ) : (
        <p className="flex-1 mr-2">{todoObj.task}</p>
      )}

      <div className="flex gap-2">
        {!todoObj.isdone && (
          <button onClick={() => setIsEditing(true)}>
            <img src="../img/edit-2.svg" alt="Edit" />
          </button>
        )}
        <button onClick={() => deleteTodo(todoObj.id)}>
          <img src="../img/trash-2.svg" alt="Delete" />
        </button>
        {!todoObj.isdone && (
          <button onClick={() => updateStatus(todoObj.id, true)}>
            <img src="../img/check.svg" alt="Done" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Todo;
