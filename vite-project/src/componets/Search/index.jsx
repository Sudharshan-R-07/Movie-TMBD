import React, { useState } from "react"
import { MovieContainer } from "../../Context/MovieContainer"
import { useContext } from "react";


const Search =()=>{
    const { search, setSearch } = useContext(MovieContainer);
    return(
        <div className="text-center m-6  ">
            <input type="text"  onChange={(e) => setSearch(e.target.value)} placeholder="Search for Movies" className="border border-black p-2 w-3xl md:xs"></input>
        </div>
    )
}

export default Search