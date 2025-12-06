
import React ,{useContext} from "react";
import {MovieContainer} from "../../Context/MovieContainer";
const Pagination =()=>{
    const {setPage,page} =useContext(MovieContainer)
    return(
        <div className="flex justify-between m-3">
            <button disabled={page==1} onClick={()=>{setPage((prev)=>
                prev-1
            )}} className="border border-gray-900 p-2 bg-gray-900 text-white rounded cursor-pointer">Prev</button>
            <button  onClick={()=>{
                setPage((prev)=>
                prev+1
    )}}
               className="border border-gray-900 p-2 bg-gray-900 text-white rounded cursor-pointer">Next</button>

        </div>
    )
}

export default Pagination