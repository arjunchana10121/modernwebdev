import "./Card.scss";

function Card(props) {
  return (
    <div className="card">
      {props.title && <h2>{props.title}</h2>}
      {props.children}
    </div>
  );
}

export default Card;