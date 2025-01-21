import React from 'react';
import { Navbar } from './Navbar';
import project1 from './image/timetable1.png';
import project2 from './image/project1.png';
import { FaGithub } from "react-icons/fa";
import project3 from './image/project3.png';
import { Webfooter } from './Webfooter';

export default function Project() {
  return (
    <div className="bg-gray-900">
      <Navbar className="fixed top-0 left-0 w-full z-10" />

      <div className="pt-[120px] sm:pt-[140px] md:pt-[150px]"> {/* Adjusted padding */}
        <div className="container mx-auto p-4 sm:p-8">
          <div className="text-[25px] sm:text-[30px] md:text-[35px] text-center text-white">
            My Recent <span className="text-yellow-500">Works</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-white mt-8">
            {/* Project Card 1 */}
            <div className="border-2 border-slate-300 rounded-lg hover:shadow-lg transition-transform transform hover:scale-105 p-4">
              <img src={project1} className="h-52 w-full object-cover rounded-md" alt="Project 1" />
              <div className="text-[18px] sm:text-[20px] text-center mt-4">Student Attendance and Timetable Management</div>
              <div className="mt-2 text-justify text-sm">
                The Student Attendance and Timetable Management System built with React.js helps students track attendance and view class schedules, while teachers manage schedules and attendance.
              </div>
              <div className="flex items-center justify-center mt-4">
                <button className="bg-yellow-500 h-10 px-4 flex items-center justify-center text-black font-semibold rounded-md">
                  <FaGithub className="mr-2" /> GitHub
                </button>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="border-2 border-slate-300 rounded-lg hover:shadow-lg transition-transform transform hover:scale-105 p-4">
              <img src={project2} className="h-52 w-full object-cover rounded-md" alt="Project 2" />
              <div className="text-[18px] sm:text-[20px] text-center mt-4">Weather App</div>
              <div className="mt-2 text-justify text-sm">
                A simple app that fetches real-time weather data from an API like OpenWeatherMap. It allows users to search for weather by city and displays temperature, humidity, and conditions with a dynamic background reflecting the weather.
              </div>
              <div className="flex items-center justify-center mt-4">
                <button className="bg-yellow-500 h-10 px-4 flex items-center justify-center text-black font-semibold rounded-md">
                  <FaGithub className="mr-2" /> GitHub
                </button>
              </div>
            </div>

            {/* Project Card 3 */}
            <div className="border-2 border-slate-300 rounded-lg hover:shadow-lg transition-transform transform hover:scale-105 p-4">
              <img src={project3} className="h-52 w-full object-cover rounded-md" alt="Project 3" />
              <div className="text-[18px] sm:text-[20px] text-center mt-4">Event Countdown App</div>
              <div className="mt-2 text-justify text-sm">
                An Event Countdown App in React.js is an interactive tool to track upcoming events with a dynamic countdown timer displaying days, hours, minutes, and seconds.
              </div>
              <div className="flex items-center justify-center mt-4">
                <button className="bg-yellow-500 h-10 px-4 flex items-center justify-center text-black font-semibold rounded-md">
                  <FaGithub className="mr-2" /> GitHub
                </button>
              </div>
            </div>

            {/* Coming Soon Cards */}
            <div className="border-2 h-[360px] border-slate-300 rounded-lg hover:shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center p-4">
              <div className="text-yellow-500 text-center text-[30px] sm:text-[40px]">
                Coming <span className="text-white">Soon...</span>
              </div>
            </div>
            <div className="border-2 h-[360px] border-slate-300 rounded-lg hover:shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center p-4">
              <div className="text-yellow-500 text-center text-[30px] sm:text-[40px]">
                Coming <span className="text-white">Soon...</span>
              </div>
            </div>
            <div className="border-2 h-[360px] border-slate-300 rounded-lg hover:shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center p-4">
              <div className="text-yellow-500 text-center text-[30px] sm:text-[40px]">
                Coming <span className="text-white">Soon...</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Webfooter/>
    </div>
  );
}
