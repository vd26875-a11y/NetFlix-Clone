import React, { useEffect, useRef, useState } from "react";
import './titleCards.css'
import { Link } from "react-router-dom";

const TitleCards=({title,category})=>{
   

    const [apiData,setApiData]=useState([]);

    const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxN2JiY2IwZmRhOWY0ODUwMTMwNDU3YjQ3NTBkNDIyZCIsIm5iZiI6MTc2ODk2ODA4Ni43NzYsInN1YiI6IjY5NzA0Zjk2OThlMjk1NjhjMzU1MjU2ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.zvQTHPB4AK9Qj3cTppjE4MHYTKOazrIMzj5Gsrdq3Qg'
  }
};

    useEffect(()=>{

    
fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
})
    return(
        <div className='titleCards'>
            <h2>{title?title:"Popular on Netflix"}</h2>
            <div className="card-list">
                {apiData.map((card,id)=>{
                    return <Link to={`/player/${card.id}`} className="card" key={id}>
                      <img src={`https://image.tmdb.org/t/p/w500` +card.poster_path} alt="" />
                      <p>{card.original_title}</p>
                    
                      </Link>
                })}
            </div>
        </div>
    )
}

export default TitleCards