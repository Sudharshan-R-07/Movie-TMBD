import React from "react";



const Navbar=()=>{
    const count = 0;
    return(
        <nav className="flex justify-between p-5 items-center bg-black shadow-2xl md:text-xs">
            <h1 className="text-4xl font-bold text-white">Movie App</h1>
            <h1 className="font-bold text-white text-2xl cursor-pointer">({count})Watchlist</h1>
        </nav>
    );
};
export default Navbar;