/* eslint-disable react/prop-types */
import "./MovieHeader.css";

function MovieHeader({ movie }) {
  return (
    <div className="movie-header">
      {/* Poster */}
      <div>
        <img src={movie.poster} alt="poster" className="poster" />
        <button className="stream-btn">Now Streaming: Watch Now</button>
      </div>

      {/* Info Section */}
      <div className="info">
        {/* Title and meta */}
        <h1 className="title">
          {movie.title} <span className="year">({movie.year})</span>
        </h1>
        <p className="meta">
          {movie.release} • {movie.genres} • {movie.runtime}
        </p>

        {/* Score + Actions */}
        <div className="actions">
          <div className="score">
            <span>{movie.score}%</span>
            <p>User Score</p>
          </div>
          <button className="action-btn">List</button>
          <button className="action-btn">Like</button>
          <button className="action-btn">Save</button>
          <button className="action-btn">★</button>
          <button className="play-btn">▶ Play Trailer</button>
        </div>

        {/* Overview */}
        <div className="overview">
          <h2>Overview</h2>
          <p>{movie.overview}</p>
        </div>

        {/* Credits */}
        <div className="credits">
          {movie.credits.map((c, i) => (
            <div key={i} className="credit">
              <p className="credit-name">{c.name}</p>
              <p className="credit-role">{c.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieHeader;
