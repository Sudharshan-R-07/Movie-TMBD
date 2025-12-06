import React from "react";
const MovieCard = ({posterurl,movietitle,movieReleaseData}) => {
    return (
        <div className="bg-gray-900 p-5 max-w-2xs  m-2 flex justify-center flex-col gap-1 rounded-xl">
            <img className="object-contain mb-1 border border-white" src={posterurl}></img>
            <h3 className="text-white ">{movietitle}</h3>
            <p className="text-white font-semibold">{movieReleaseData}</p>
        </div>
    )
}
export default MovieCard;
