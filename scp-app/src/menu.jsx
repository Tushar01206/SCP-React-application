import "./Menu.css";

function Menu({ scps, onSelect, selected }) {
  return (
    <div className="menu">
      <h2>SCP List</h2>
      <ul>
        {scps.map((scp, index) => (
          <li
            key={index}
            className={selected && selected.item === scp.item ? "active" : ""}
            onClick={() => onSelect(scp)}
          >
            {scp.item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Menu;
