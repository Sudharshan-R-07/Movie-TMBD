import React, { useEffect, useState,} from "react";
import MovieCard from "../MovieCard";
import { useContext } from "react";
import {MovieContainer} from "../../Context/MovieContainer";
const MovieList = () => {
  const {page,load,setLoading,search} =useContext(MovieContainer)
    const [movieList,setMovieList]=useState([])
   
    
    const fetchMovies=()=>{
      setLoading(true)
        const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZmViOTUwZTAzYzg2NjMwOGNlNmE4ZGQ3YWZmYzgyYSIsIm5iZiI6MTc2NDY4Mjg2MS40NzksInN1YiI6IjY5MmVlYzZkMzkyMmQ3NTZhZDZlMmVmNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.g2qIC0qak-ZUjbByqpg-bt29eldLeHIljpmKvNb8upU'
  }
};
let url=`https://api.themoviedb.org/3/movie/popular?language=en-US&page=1${page}`

if(search){
  url=`https://api.themoviedb.org/3/search/movie?query=${search}&page=${page}`  
}

fetch(url, options)
  .then(res => res.json())
  .then(res => {
  setMovieList(res.results);
  setLoading(false)
})

  .catch(err => console.log(err));

  

  if(load){
    <h1>LOADING</h1>
  }
    }
    useEffect(()=>{
        fetchMovies()
    },[page,search])
    return (
        
            <div className="flex flex-wrap items-center justify-center">
              <h1>{name}</h1>
                {movieList.map((Movie) =>{

                    return <MovieCard 
                    key={Movie.id}
                    movietitle={Movie.title} 
                    movieReleaseData={Movie.release_date} 
                    posterurl={`https://image.tmdb.org/t/p/original/${Movie.poster_path}`}></MovieCard>
                })}
                
            </div>

    )
}
export default MovieList;
