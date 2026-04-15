import React from 'react'
import Button from '../../Button/Button'
import img from "../../../assets/image copy 8.png";
export default function Uic(props) {
    let {el}=props
  return (
    <div className='w-[99%] m-4 lg:w-[23%] mt-6 mb-6 shadow text-center'>
      <img src={el.img} alt="" />
      <div className='p-3'>
      <p>Пеноплекс Кофморт 1185х585х20мм <br /> 20 плит, 13.86м2, 0.278м3</p>
      <h1 className='text-blue-500 text-3xl font-bold mt-4 mb-4'>{el.price}</h1>
      <div className='flex items-center justify-between'>
        <button className='p-4 pt-2 pb-2 text-2xl border'>-</button>
        <button className='p-4 pt-2 pb-2 text-2xl border'>1</button>
        <button className='p-4 pt-2 pb-2 text-2xl border'>+</button>
        <Button>
            <img className='w-[20%] lg:w-8' src={img} alt="" />
        </Button>
      </div>
    </div>
    </div>
  )
}
