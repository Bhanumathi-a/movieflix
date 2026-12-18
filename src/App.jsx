import Header from "./components/Header"
import PopularMovies from "./components/PopularMovies"
import UpcomingMovies from "./components/UpcomingMovies"

const App = () => {
  return (
    <>
      <div>
        <Header />

        <PopularMovies />
        <UpcomingMovies />
      </div>
    </>
  )
}

export default App
