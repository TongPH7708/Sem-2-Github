function Task({ id, task, isDone, toggleTaskButton }) {
console.log(task)

const handleCheckboxClick = (e) => {
  toggleTaskButton(id)
}
  return (
    <div className="d-flex align-items-center my-2">
      <input 
      type="checkbox" 
      className="me-3" 
      checked={isDone} 
      readOnly
      onChange={e => {handleCheckboxClick} } />
      <span className={isDone ? "text-decoration-line-through" : ""}>{task}</span>
    </div>
  );
}

export default Task;