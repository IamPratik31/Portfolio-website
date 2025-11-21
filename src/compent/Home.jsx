import { Navbar } from "./Navbar";
import { Webfooter } from "./Webfooter";
import img3 from './image/yellowlogo.png';

export function Home() {
  return(

<div> 

    <div className="text-white bg-gray-900 min-h-screen flex flex-col lg:flex-row"> 
      <Navbar />
      
      <div className="pt-[200px] px-4 md:px-10 lg:px-20 text-center lg:text-left flex-1">
        <div className="text-[30px] md:text-[35px]">Hello,</div>

        <div className="text-[35px] md:text-[50px] flex justify-center lg:justify-start">
          I'M 
          <div className="ml-1 text-yellow-500">Pratik Chavan</div>
        </div>

        <div className="text-[30px] md:text-[50px] pt-4">Frontend Developer!</div>
      </div>
      
       
      <div className="mt-[100px] lg:mt-[200px] lg:ml-[50px] mx-auto flex-shrink-0  md:pr-[100px]">
        <img src={img3} alt="Logo" className="max-w-full h-auto" />
      </div>
    
    </div>
    <Webfooter/>
    </div>
  
  );
}
