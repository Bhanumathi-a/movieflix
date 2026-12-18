const API_IMG_URL = import.meta.env.VITE_API_IMAGE_URL

const Movies = ({ movie }) => {
  return (
    <>
      <div className='card-item'>
        <img
          src={`${API_IMG_URL}/${movie.backdrop_path}`}
          className='card-image'
          alt={movie.title}
        />
        <h2 className='card-title'>{movie.title}</h2>
      </div>
    </>
  )
}

export default Movies
