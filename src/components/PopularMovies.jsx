import { useEffect, useState } from "react"
import { fetchMovies } from "../services/movieApi"
import Movies from "./Movies"

const PopularMovies = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const data = await fetchMovies("/movie/popular")
        // console.log("Data from app", data)
        setMovies(data.results)
      } catch (err) {
        console.log(err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchPopularMovies()
  }, [])
  return (
    <>
      <h2>Popular Movies</h2>
      {!loading && !error && (
        <main className='grid'>
          {movies.map((movie) => (
            <div key={movie.id} className='card'>
              <Movies movie={movie} />
            </div>
          ))}
        </main>
      )}
    </>
  )
}

export default PopularMovies
