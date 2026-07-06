import React, { useEffect, useState } from 'react'
import back_arrow from './../../assets/back_arrow_icon.png'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { Link, useNavigate } from "react-router-dom";
export default function Player() {
  const navigate = useNavigate();
  const {id} = useParams();
const[videoApis,setVideo  ] = useState({
  name:"",
  key:"",
  pusblished_at:"",
  typeof:""
})
async function vedioApi () {
  try{
    const result = await axios.get(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,{
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMmY4ZDMzYzQzYzA4NGQxNDU0ZDU5M2Q0ZWUwOWU4YSIsIm5iZiI6MTc3NjA0MDM0Ni4wNTIsInN1YiI6IjY5ZGMzOTlhMDlmNDFiYzcyMjliODYyYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.weDGeLxLiv6sg1v_2x-hB5eUH4yqW-HzOQzfyj5R9jk'
      }
    })
    setVideo(result.data.results[0]);
  }catch (error) {
    console.error('Error fetching data:', error);
  }
  
  
}

useEffect(() => {
  vedioApi()
}, [id]);
  return (
    <div className='flex flex-col justify-center items-center h-screen relative px-4'>
      <img onClick={()=>navigate('/')} src={back_arrow} alt="" className='w-12.5  absolute top-5 left-5 cursor-pointer' />
      <iframe src={`https://www.youtube.com/embed/${videoApis.key}`} title='trailer' frameBorder="0" className='w-[90%] h-[90%] rounded-[10px]'></iframe>
      <div className="flex justify-between items-center w-[90%] text-white mt-5">
        <p>{videoApis.published_at}</p>
        <p>{videoApis.name}</p>
        <p>{videoApis.type}</p>
      </div>
    </div>
  )
}
