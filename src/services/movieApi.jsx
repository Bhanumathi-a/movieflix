const API_URL = import.meta.env.VITE_API_URL
const API_TOKEN = import.meta.env.VITE_API_TOKEN

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_TOKEN} `,
  },
}

export const fetchMovies = async (endpoint) => {
  const res = await fetch(`${API_URL}${endpoint}`, options)
  if (!res.ok) throw new Error("Failed to fetch data!")
  const data = await res.json()
  // console.log("data from service", data)
  return data
}
