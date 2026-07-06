// A FUNCTIONAL COMPONENT is just a JavaScript function that returns JSX.
// PROPS ("properties") are the inputs we pass in from the parent.
// Because it reads everything from props, this ONE component can be
// REUSED to render many different cards.

function Card(props) {
  return (
    <div className="card">
      <span className="card__emoji">{props.emoji}</span>
      <h2 className="card__title">{props.title}</h2>
      <p className="card__text">{props.description}</p>
    </div>
  )
}

export default Card



