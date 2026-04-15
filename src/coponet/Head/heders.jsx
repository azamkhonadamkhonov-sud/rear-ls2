import React from 'react'
import img from "../../assets/image copy 2.png";
import img1 from "../../assets/image copy.png";
import img2 from "../../assets/image copy 3.png";
export default function Headers() {
  return (
    <header>
      <nav className='flex items-center w-[90%] m-auto justify-between mt-6 mb-6'>
        <div className='flex items-center gap-9'>
            <img src={img} alt="" />
            <p className='text-gray-400 border-l pl-6 hidden lg:block'>От завода без посредников</p>
        </div>
        <div className='lg:flex items-center gap-8 hidden'>
          <p>Доставка</p>
          <p>Оплата</p>
          <p>Контакты</p>
          <div className='flex items-center gap-2'>
            <img className='w-5' src={img1} alt="" />
            <p>8-800-550-01-09</p>
          </div>
          <img className='w-10 ' src={img2} alt="" />
        </div>
      </nav>
    </header>
  )
}
