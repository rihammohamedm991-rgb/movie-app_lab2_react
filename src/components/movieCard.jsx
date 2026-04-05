function MovieCard({ movie, onBuy }) {

  const getButtonColor = (tickets) => {
    if (tickets === 0) return "secondary";
    if (tickets === 1) return "danger";
    if (tickets <= 3) return "warning";
    return "success";
  };

  const getButtonLabel = (tickets) => {
    if (tickets === 0) return "Sold Out";
    if (tickets === 1) return "Last Ticket!";
    return "Buy Now";
  };

  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow">

        <img
          src={movie.image}
          alt={movie.name}
          className="card-img-top movie-img"
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{movie.name}</h5>
          <p>📅 Year: {movie.year}</p>
          <p>🎭 Genre: {movie.genre}</p>
          <p>💵 Price: ${movie.price}</p>
          <p>🎟️ Tickets: <strong>{movie.tickets}</strong></p>

          <button
            className={`btn btn-${getButtonColor(movie.tickets)} mt-auto w-100`}
            onClick={() => onBuy(movie.id)}
            disabled={movie.tickets === 0}
          >
            {getButtonLabel(movie.tickets)}
          </button>
        </div>

      </div>
    </div>
  );
}

export default MovieCard;