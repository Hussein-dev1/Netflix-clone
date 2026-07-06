import React, { useEffect, useRef, useState  } from 'react'
import cards_data from './../../assets/cards/Cards_data'
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
export default function TitleCards({title , category}) {
  

const[popularMovie,setPopularMovie]=useState([])

async function fetchDataMovie() {
  try {
    const response = await axios.get(`https://api.themoviedb.org/3/movie/${category?category:'now_playing'}?language=en-US&page=1`, {
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMmY4ZDMzYzQzYzA4NGQxNDU0ZDU5M2Q0ZWUwOWU4YSIsIm5iZiI6MTc3NjA0MDM0Ni4wNTIsInN1YiI6IjY5ZGMzOTlhMDlmNDFiYzcyMjliODYyYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.weDGeLxLiv6sg1v_2x-hB5eUH4yqW-HzOQzfyj5R9jk'
      }
    });
    setPopularMovie(response.data.results);
    
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


const scrollRef = useRef(null)

const handlewheel=(event)=>{
  event.preventDefault();
  scrollRef.current.scrollLeft+= event.deltaY
}



useEffect(() => {
  fetchDataMovie();
  
  const element = scrollRef.current;

  element.addEventListener('wheel', handlewheel);

  return () => {
    element.removeEventListener('wheel', handlewheel);
  };
}, []);
  return (
    <div className='mt-12.5 mb-7.5'>
    <h2 className='mb-2'>{title}</h2>
    <div className="card-list  flex gap-2.5 overflow-x-auto scrollbar-hide pb-4 overflow-scroll" ref={scrollRef} >
      {
        popularMovie?.map((e , index)=>{
            return <Link to={`/player/${e.id}`}><div key={index} className=" relative min-w-60 cursor-pointer hover:scale-105 transition-transform ">
            <img  src={`https://image.tmdb.org/t/p/w500${e.backdrop_path}`} alt="" className='w-full rounded-md object-cover ' />
            <p className='absolute bottom-3 right-5 text-white font-semibold drop-shadow-lg text-sm '>{e.original_title}</p>
          </div></Link>
        })
      }
    </div>
    </div>
  )
}
