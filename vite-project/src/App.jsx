import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './componets/Navbar'
import Search from './componets/Search'
import MovieList from './componets/MovieList'
import Pagination from './componets/Pagination'
import Provider from './Context/MovieContainer'




function App() {
  return (
    <>
      <Provider>
        <Navbar></Navbar>
        <Search></Search>
        <MovieList></MovieList>
        <Pagination></Pagination>
      </Provider>

    </>
  )
}

export default App
