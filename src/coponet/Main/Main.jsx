import React from 'react'
import Button from '../Button/Button'
import img from "../../assets/image copy 4.png";
import img1 from "../../assets/image copy 6.png";
import img2 from "../../assets/image copy 5.png";
import img3 from "../../assets/tour-1 1.png";
import img4 from "../../assets/image.png";
import Card from './card/Card';
import Card1 from './card/Card1';
import Card3 from './card/Card3';
import Card2 from './card/Card2';
export default function Main() {
  return (
    <main>
        <div className='bg-gray-200 pt-4 pb-4 '>
      <div className='w-[90%] m-auto  flex items-center justify-between'>
        <Button text="Каталог">
            <img className='w-6 ' src={img} alt="" />
        </Button>
        <div className='mt-4 mb-4 flex items-center justify-between pl-2 border border-gray-400 w-[60%] bg-white'>
            <input className='w-[80%]' type="text" placeholder='Поиск' />
            <img className='w-10 ' src={img1} alt="" />
        </div>
        <img className='w-20 lg:block hidden' src={img2} alt="" />
      </div>
      </div>
      <div className='mb-8  bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${img3})` }}>
        <div className='lg:flex pt-12 text-white pb-12 w-[90%] m-auto items-center justify-between'>
            <div>
                <h2 className='text-5xl mb-4'>Новинка в России</h2>
                <p className='mb-8 text-xl'>Север - теплоизоляция <br /> для сурового климата</p>
                <h1 className='text-5xl font-bold mb-10'>от 850 ₽ за 3м2</h1>
                <Button text="Подробнее"/>
            </div>
        <img className='mt-6 lg:w-[40%]' src={img4} alt="" />
        </div>
      </div>
      <div className='w-[90%] m-auto mt-14 mb-14 border-b'>
        <div className='flex items-center justify-between'>
            <h1 className='text-2xl lg:text-4xl'>Теплоизоляция</h1>
            <Button text="Смотреть все"/>
        </div>
            <Card/>
      </div>
      <div className='w-[90%] m-auto mt-14 mb-14 border-b'>
        <div className='flex items-center justify-between'>
            <h1 className='text-2xl lg:text-4xl'>Строительные блоки</h1>
            <Button text="Смотреть все"/>
        </div>
            <Card1/>
      </div>
      <div className='w-[90%] m-auto mt-14 mb-14 border-b'>
        <div className='flex items-center justify-between'>
            <h1 className='text-2xl lg:text-4xl'>Листовые материалы</h1>
            <Button text="Смотреть все"/>
        </div>
       <Card2/>
      </div>
      <div className='w-[90%] m-auto mt-14 mb-14 border-b'>
        <div className='flex items-center justify-between'>
            <h1 className='text-2xl lg:text-4xl'>Кровля и водосток</h1>
            <Button text="Смотреть все"/>
        </div>
            <Card3/>
      </div>
      <div className='m-auto w-[45%] lg:w-[14%] mt-8 mb-8 text-center'>
        <Button text="Показать все"/>
      </div>
    </main>
  )
}
