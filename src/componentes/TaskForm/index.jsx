import InputField from "../InputField";
import Button from "../Button";
import TaskItem from "../TaskItem";

function TaskForm() {
  const tasks = [
    { label: "Manos a la obra 5", checked: false },
    { label: "Manos a la obra 4", checked: false },
    { label: "Manos a la obra 3", checked: false },
    { label: "Manos a la obra 2", checked: false },
    { label: "Manos a la obra 1", checked: true },
  ];

  return (
    <form action="/enviar-respuesta">
      <InputField placeholder="Ingrese una tarea" />
      <Button text="Agregar" />
      <br />
      {tasks.map((task, index) => (
        <div key={index}>
          <TaskItem label={task.label} checked={task.checked} />
          <br />
        </div>
      ))}
    </form>
  );
}

export default TaskForm;
