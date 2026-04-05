import { useState } from "react";
import moviesData from "./data/movies";
import MovieCard from "./components/movieCard";

function App() {

  const [movies, setMovies] = useState(moviesData);

  const handleBuy = (id) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id && movie.tickets > 0
          ? { ...movie, tickets: movie.tickets - 1 }
          : movie
      )
    );
  };

  return (
    <div>

      {/* Header */}
      <header className="text-center py-4 mb-4"
        style={{ background: "#1a1a2e", borderBottom: "2px solid #e94560" }}>
        <h1 style={{color:"#f4d03f",letterSpacing:"3px"}}>🎬 Movies</h1>
      </header>

      {/* Cards Grid */}
      <div className="container">
        <div className="row justify-content-center">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onBuy={handleBuy} />
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;
