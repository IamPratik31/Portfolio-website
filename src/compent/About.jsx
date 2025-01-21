import React from 'react'
import { Navbar } from './Navbar'
import img2 from './image/coder.png';
import img4 from './image/icon/javaa.png'
import img5 from './image/icon/js.png'
import img6 from './image/icon/c++.png'
import img7 from './image/icon/html.png'
import img8 from './image/icon/react.png'
import img9 from './image/icon/css.png'
import img10 from './image/icon/py.png'
import { Webfooter } from './Webfooter';
 
 
 


export default function About() {
  return (
    <div> 
    <div className='md:h-[1500px]  bg-gray-900'>
        <Navbar/> 
<div className="flex flex-col lg:flex-row justify-evenly items-center lg:items-start px-4 lg:px-0">
  <div className="w-full lg:w-[700px] h-auto lg:h-[500px] lg:mt-[150px] text-white text-[20px] lg:text-[25px] lg:right-6">
    <div className="text-yellow-500 text-[30px] lg:text-[40px] text-center mb-4 lg:mb-8 mt-[100px] font-normal">About Me</div>
    I'm  <span className=' text-yellow-500'> Pratik Chavan</span>, a frontend developer who builds clean and responsive user interfaces using React.js and other web technologies. I love coding and creating web experiences that are both functional and beautiful.
    <br /><br />
    When I'm not coding, I enjoy traveling to new places and playing games.
  </div>
  <div className="w-full lg:w-[700px] h-auto lg:h-[500px] mt-12 lg:mt-[200px]  flex items-center justify-center">
    <img src={img2} alt="Your Image" className="max-w-full h-auto" />
  </div>
</div>

  <div className=' text-white text-[40px] mt-[50px] text-center p-[2px] font-normal'> Professional  <span className=' text-yellow-500'>  Skillset</span> </div> 

<div className=' flex flex-wrap  justify-evenly md:mb-[500px]  p-[75px]  md:mr-[150px] md:ml-[150px]'>
      
 
 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2  border-slate-300 hover:w-[250px] hover:h-[150px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img6} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>

 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2 border-slate-300  hover:w-[280px] hover:h-[180px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img4} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>


 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2  border-slate-300 hover:w-[280px] hover:h-[180px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img5} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>


 
 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2  border-slate-300 hover:w-[280px] hover:h-[180px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img7} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>


 
 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2  border-slate-300 hover:w-[280px] hover:h-[180px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img9} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>

 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2  border-slate-300 hover:w-[280px] hover:h-[180px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img8} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>


 <div className='w-[220px] h-[131px] p-[10px] m-[15px] border-2  border-slate-300 hover:w-[280px] hover:h-[180px] hover:shadow-lg transition-all duration-300 ease-in-out transform'>
  <img src={img10} className='h-full w-full object-contain hover:scale-105 transition-transform duration-300 ease-in-out'/>
 </div>
 
 

 
  

 

</div>
     </div>
     <Webfooter/>
     </div>
  )
}
