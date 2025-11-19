import Checkbox from "../Checkbox";
import { FaTrash } from "react-icons/fa";

function TaskItem({ label, checked, onDelete }) {
  return (
    <div className= "    task-item">
      <Checkbox label={label} checked={checked} />
      <button className="delete-btn" onClick={onDelete}>
        <FaTrash />
      </button>
    </div>
  );
}

export default TaskItem;
