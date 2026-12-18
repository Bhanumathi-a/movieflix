import { useEffect, useState } from "react"
import Movies from "./components/Movies"
import Header from "./components/Header"
import PopulerMovies from "./components/PopulerMovies"

const App = () => {
  const [movies, setMoview] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_URL = import.meta.env.VITE_API_URL
  const API_TOKEN = import.meta.env.VITE_API_TOKEN

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${API_TOKEN} `,
    },
  }

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(`${API_URL}/movie/popular`, options)
        if (!res.ok) throw new Error("Failed to fetch data!")
        const data = await res.json()
        console.log(data)
        setMoview(data.results)
      } catch (err) {
        console.log(err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [])

  return (
    <>
      <div>
        <Header />
        <h2>Populer Movies</h2>
        <PopulerMovies />
        {!loading && !error && (
          <main className='grid'>
            {movies.map((movie) => (
              <div key={movie.id} className='card'>
                <Movies movie={movie} />
              </div>
            ))}
          </main>
        )}
      </div>
    </>
  )
}

export default App
