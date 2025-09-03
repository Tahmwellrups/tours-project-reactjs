import { useState } from 'react'

function Tour({ id, image, info, name, price, removeTour }) {
  const [readMore, setReadMore] = useState(false)
  return (
    <article className="single-tour">
      <div className="tour-price">${price}</div>
      <img src={image} alt={name} className="img" />
      <div className="tour-info">
        <h5>{name}</h5>
        <p>
          {readMore ? info : `${info.substring(0, 200)}... `}
          <button
            type="button"
            className="info-btn"
            onClick={() => setReadMore(!readMore)}
          >
            {!readMore ? 'Read More' : 'Show Less'}
          </button>
        </p>
        <button
          type="button"
          className="btn btn-block delete-btn"
          onClick={() => removeTour(id)}
        >
          Not Interested
        </button>
      </div>
    </article>
  )
}

export default Tour
