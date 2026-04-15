import React from 'react'
import img1 from "../../assets/image copy.png"
import img2 from "../../assets/image copy 25.png"
// import { Building, Clock, MapPin, Phone } from 'lucide-react'
export default function Footer() {
  return (
    <div className='p-4 lg:flex justify-evenly pt-20 pb-20 bg-[#1E2126] text-[#C7C7C7]'>
        <div>
            <img className='mb-10 w-8' src={img1} alt="" />
            <p className='text-[25px] font-sans mb-7'>8-800-550-01-09</p>
            <p className='mb-7'>postav.irk@mail.ru</p>
            <img className=' mb-10 w-40' src={img2} alt="" />
            <p>© 2023 все права защищены</p>
        </div>
        <div>
          <p className='mb-10 text-[20px] font-sans font-bold'>Информация</p>
          <p className='mb-10'>Оплата</p>
          <p className='mb-10'>Доставка</p>
          <p className='mb-10'>Политика обработки персональных данных</p>
          <p className='mb-10'>Согласие на обработку персональных данных</p>
        </div>
        <div>
          <p className='mb-10 text-[20px] font-sans font-bold'>Центральный офис и склад</p>
          <div className='flex items-center gap-3 mb-10'>
            {/* <MapPin /> */}
            <p>г. Иркутск ул. Ракитная стр 4 корп 11</p>
          </div>
          <div className='flex items-center gap-3 mb-10'>
            {/* <Phone /> */}
            <p>8-800-550-01-09</p>
          </div>
          <div className='flex items-center gap-3 mb-10'>
            {/* <Clock /> */}
            <p>Режим работы: Пн-Пт с 9:00 до 18:00, Сб с 9:00 до 14:00</p>
          </div>
          <div className='flex items-center gap-3 mb-10'>
            {/* <Building /> */}
            <p>Региональные склады</p>
          </div>
        </div>
    </div>
  )
}