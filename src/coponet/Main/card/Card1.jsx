import React from 'react'
import img from "../../../assets/image copy 12.png";
import img2 from "../../../assets/image copy 13.png";
import img3 from "../../../assets/image copy 14.png";
import img4 from "../../../assets/image copy 15.png";
import Uic from '../uic/uic';
export default function Card1() {
 let data=[
    {
        id:1,
        img:img,
        price:"2 491 ₽/шт."
    },
    {
        id:2,
        img:img2,
        price:"3 200 ₽/шт."
    },
    {
        id:3,
        img:img3,
        price:"1 345 ₽/шт."
    },
    {
        id:4,
        img:img4,
        price:"2 600 ₽/шт."
    },
 ]
  return (
    <div className='flex items-center justify-between mt-8 mb-8 overflow-x-auto'>
      {data.map((el)=>(
        <Uic key={el.id} el={el}/>
      ))}
    </div>
  )
}
