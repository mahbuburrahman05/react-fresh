import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import myImage from "./assets/hero.png";
import logo from "./assets/Fresh.png";



function App() {
  let [products, setProducts] = useState(  []);
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProducts(data));

  }, []);
  console.log(products);
  return (
    <>
      <nav className=' border-b-1  bg-[#FAE3B6] shadow-lg'>
        <div className=' justify-between h-16 w-[1200px] flex items-center px-10'>
          <img src={logo} alt="" />
          <ul className='flex font-semibold'>
            <li className=' ml-10'>Home</li>
            <li className=' ml-10'>Products</li>
            <li className=' ml-10'>About</li>
            <li className=' ml-10'>Contact</li>
          </ul>
          <div className=''>
            <button className='shadow-2xl bg-[#fbd794] font-semibold
  px-4 py-2 mr-6 rounded hover:bg-[#d3ab60]'>Login</button>
            <button className='bg-[#FDBB57] font-semibold hover:bg-[#b2700d] px-4 py-2 rounded'>SignUp</button>
          </div>
        </div>
      </nav>
      <section className='bg-[#FAE3B6] pb-20'>
        <div className="flex w-[1200px] mx-auto gap-8 p-9 ">
          <div className='w-[50%]'>
            <h1 className='text-[64px] ml-[40px] w-[520px] font-semibold'>Find The Best Fashion Style
              For You</h1>
            <p className='text-[#000000] text-[22px] w-[500px] ml-[40px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
            <button className='w-[300px] h-[70px] bg-black text-white rounded-[10px] mt-[60px] ml-[40px]'>Shop Now</button>
          </div>
          <div className='w-[50%]'>
            <img className=' mt-6 w-[520px] h-[550px]' src={myImage} alt="" />
          </div>
        </div>
      </section>
      <div className='flex flex-wrap w-[1200px] mx-auto gap-8 p-9 bg-slate-100 justify-center   pt-10'>
        {
          products.map((item) => (
            <div className='flex bg-white shadow-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1  rounded-2xl flex-col justify-between w-[280px] p-4 ' key={item.id}>
              <img className='w-[150px] h-[170px] ml-14 mb-4' src={item.image} alt={item.title} />
              <h2 className='text-[20px]'>{item.title}</h2>
              <p className='text-[14px] text-gray-400'>{item.description}</p>
              <div className="flex justify-center">
                <span className='font-bold text-green-600 text-[18px] mt-3'>${item.price}</span>
                <button className='ml-auto hover:bg-cyan-500 bg-blue-500 text-white px-4 py-2 rounded mt-2'>Add to Cart</button>
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default App
