import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export function Webfooter() {
  return (
    <div className="bg-gray-950 w-full h-[70px] flex flex-col items-center justify-center">
      <div className="flex">
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-3 text-white hover:text-gray-400"
        >
          <FaInstagram size={24} />
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-3 text-white hover:text-gray-400"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          href="https://www.github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-3 text-white hover:text-gray-400"
        >
          <FaGithub size={24} />
        </a>
      </div>
      <p className="text-gray-500 text-sm mt-2">
        © {new Date().getFullYear()} Pratik Chavan. All rights reserved.
      </p>
    </div>
  );
}
