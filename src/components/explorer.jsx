import "./explorer.css";


function Explorer({ item }) {
  return (
    <div className="card">
      <h2>{item.title}</h2>
      <p>{item.description}</p>
      <a
        href={item.link}
        target="_blank"
        rel="noreferrer"
        className="btn"
      >
        Visit
      </a>
    </div>
  );
}

export default Explorer;