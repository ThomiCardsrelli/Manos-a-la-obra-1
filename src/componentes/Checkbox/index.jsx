function Checkbox({ label, checked }) {
  return (
    <label>
      <input type="checkbox" defaultChecked={checked} /> {label}
    </label>
  );
}

export default Checkbox;
