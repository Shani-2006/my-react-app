import styles from "./Post.module.css";
import { useState } from "react";

function Post({ name, content = " ", onClick, onSave, onDelete }) {
  const [editableContent, setEditableContent] = useState(content);
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (event) => {
    setEditableContent(event.target.value);
  };

  const handleEditClick = (event) => {
    event.stopPropagation();
    setIsEditing(true);
  };

  const handleCancelClick = (event) => {
    event.stopPropagation();
    setIsEditing(false);
    setEditableContent(content);
  };

  const handleSaveClick = (event) => {
    event.stopPropagation();
    onSave(editableContent);
    setIsEditing(false);
  };

  const handleDeleteClick = (event) => {
    event.stopPropagation();
    onDelete();
  };

  return (
    <div className={styles.container} onClick={onClick}>
      <p className={styles.name}>{name}</p>
      <p className={styles.content}>{content}</p>

      {!isEditing && (
        <button className={styles.button} onClick={handleEditClick}>
          Edit
        </button>
      )}

      <button className={styles.button} onClick={handleDeleteClick}>
        Delete
      </button>

      {isEditing && (
        <div className={styles.editSection}>
          <input
            value={editableContent}
            className={styles.input}
            type="text"
            onChange={handleInputChange}
            placeholder="Edit post content"
            autoFocus
          />

          <div className={styles.buttonGroup}>
            <button
              className={styles.button + " " + styles.buttonSave}
              onClick={handleSaveClick}
            >
              Save
            </button>

            <button
              className={styles.button + " " + styles.buttonCancel}
              onClick={handleCancelClick}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;