import React from "react";
import { createContext } from "react";
import MovieList from "../componets/MovieList";
export const MovieContainer=createContext();
import { useState } from "react";

const Provider =({children})=>{
    const [page,setPage]=useState(1);
    const [load,setLoading]=useState(false)
    const [search,setSearch]=useState("")
    return(
        <MovieContainer.Provider
            value={{

              setPage, 
              page,
              load,
              setLoading,
              search,
              setSearch
               }}>{children}
        </MovieContainer.Provider>
    )
}

export default Provider;