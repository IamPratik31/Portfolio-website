import React from 'react';
import { Navbar } from './Navbar';
import resumePDF from  './image/myresume.pdf';
import { Webfooter } from './Webfooter';

export default function Resume() {
  return (
     
    <div className="Resume bg-gray-900">
      <Navbar />

      <div className="flex flex-col items-center justify-center h-screen space-y-6">
        {/* PDF Viewer */}
        <div className="w-full max-w-4xl h-[1000px] bg-white rounded-md shadow-lg overflow-hidden  mt-[100px]">
          <iframe
            src={resumePDF}
            title="Resume"
            className="w-full h-full"
          />
        </div>

        {/* Download Button */}
        <a
          href={resumePDF}
          download="My_Resume.pdf"
          className="bg-yellow-500 text-[20px] font-semibold w-[200px] rounded-md text-center py-3 text-black mb-[200px]"
        >
          Download Resume
        </a>
      </div>
      
  
    <Webfooter/>
    </div>
  );
}
