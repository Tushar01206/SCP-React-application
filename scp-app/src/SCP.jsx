import "./SCP.css";

function SCP({ selectedSCP }) {
  return (
    <div className="scp-details">
      <h2>{selectedSCP.item}</h2>
      <h3 className={`scp-class ${selectedSCP.class.toLowerCase()}`}>
        {selectedSCP.class}
      </h3>
      <p>
        <strong>Description: </strong>
        {selectedSCP.desc}
      </p>
      <p>
        <strong>Containment: </strong>
        {selectedSCP.containment}
      </p>
    </div>
  );
}

export default SCP;
