import MovieHeader from "./components/MovieHeader";
import "./App.css";

function App() {
  // Static mock data (since screenshot content isn’t all in OMDB)
  const movie = {
    title: "Guardians of the Galaxy Vol. 2",
    year: "2017",
    release: "05/02/2017 (KR)",
    genres: "Adventure, Action, Science Fiction",
    runtime: "2h 17m",
    score: 76,
    overview:
      "The Guardians must fight to keep their newfound family together as they unravel the mysteries of Peter Quill’s true parentage.",
    poster:
      "https://image.tmdb.org/t/p/w500/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg",
    credits: [
      { name: "James Gunn", role: "Director, Writer" },
      { name: "Bill Mantlo", role: "Characters" },
      { name: "Keith Giffen", role: "Characters" },
      { name: "Steve Englehart", role: "Characters" },
      { name: "Larry Lieber", role: "Characters" },
      { name: "Steve Gan", role: "Characters" },
      { name: "Jack Kirby", role: "Characters" },
      { name: "Val Mayerik", role: "Characters" },
      { name: "Jim Starlin", role: "Characters" },
      { name: "Stan Lee", role: "Characters" },
      { name: "Steve Gerber", role: "Characters" },
    ],
  };

  return (
    <div className="app-container">
      <MovieHeader movie={movie} />
    </div>
  );
}

export default App;
