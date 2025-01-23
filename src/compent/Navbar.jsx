import { useState } from "react";
import { Link } from "react-router-dom";
import img1 from './image/webb.png';
import { IoHomeOutline } from "react-icons/io5";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { AiOutlineFileText } from "react-icons/ai";
import { LuUserRound } from "react-icons/lu";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <nav className=" hidden  phone:flex md:flex space-x-4 p-4 fixed w-full bg-gray-800 text-white pt-[12px] z-50">
        <div className="flex justify-around h-[60px] w-full">
          <div className=" w-[800px] top-0">

            <div className=" fixed h-[180px] w-[180px] left-0 bottom-auto top-0">

              <img src={img1} />

            </div>
          </div>



          <div className="pt-4 font-normal text-[20px] relative inline-block after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer">
            <Link to={"/"} className="flex items-center gap-2">
              <IoHomeOutline className="text-[24px]" />
              <span>Home</span>
            </Link>
          </div>

          <div className="pt-4 font-normal text-[20px] relative inline-block after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer">
            <Link to={"/About"} className="flex items-center space-x-2">
              <LuUserRound className="text-2xl" />
              <span>About</span>
            </Link>
          </div>




          <div className="pt-4 font-normal text-[20px] relative inline-block after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer">
            <Link to={"/Project"} className="flex items-center space-x-2">
              <AiOutlineFundProjectionScreen className="text-2xl" />
              <span>Project</span>
            </Link>
          </div>

          <div className="pt-4 font-normal text-[20px] relative inline-block after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer">
            <Link to={"/Resume"} className="flex items-center space-x-2">
              <AiOutlineFileText className="text-2xl" />
              <span>Resume</span>
            </Link>
          </div>

        </div>

      </nav>




      <div className="   md:hidden fixed flex justify-around h-[60px] w-full  bg-gray-800">
        <div className=" md:hidden fixed h-[130px] w-[130px] left-0 bottom-auto top-0">

          <img src={img1} />

        </div>

        <button className="fixed top-4 right-4 z-50 phone:block md:hidden" onClick={toggleSidebar}>
          <div className="w-8 h-8 flex flex-col justify-between items-center">
            <div className="w-6 h-1 bg-white"></div>
            <div className="w-6 h-1 bg-white"></div>
            <div className="w-6 h-1 bg-white"></div>
          </div>
        </button>
      </div>

      <div
        className={`fixed top-0 left-0 w-[75%] h-full bg-gray-800 text-white transform ${isOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out phone:block md:hidden`}
      >
        <div className="flex justify-between items-center p-2 border-b border-gray-700">
          <div className=" font-medium text-[30px] w-[90px] left-1">
            <img src={img1} />
          </div>
          <button onClick={toggleSidebar} className="text-xl">
            ✖
          </button>
        </div>
        <ul className="space-y-6 p-4">
          <li className=" text-[25px] font-semibold text-yellow-500"> Menu </li>
          <li className="font-normal relative   after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"><Link to={"/"}> Home</Link></li>
          <li className="font-normal relative  after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"><Link to={"/About"}> About</Link></li>
          <li className="font-normal relative  after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"><Link to={"/Project"}> Project</Link></li>
          <li className="font-normal relative   after:absolute after:left-0 after:bottom-0 after:h-[4px] after:w-full after:scale-x-0 after:bg-purple-400 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"><Link to={"/Resume"}> Resume</Link></li>
        </ul>
      </div>



    </div>
  );
}
