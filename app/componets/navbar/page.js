"use client";

import { useState, useEffect } from "react";
import { FaChevronDown, FaBars, FaSearch } from "react-icons/fa";
import {
  FaHome, FaInfoCircle, FaMapMarkedAlt, FaPhotoVideo, FaChalkboardTeacher,
  FaHandsHelping, FaUserInjured, FaBriefcase, FaFileContract, FaQuestionCircle, FaEnvelope, FaFirstAid
} from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);


  // Scroll event listener to track the scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Handle dropdown visibility with a delay
  const handleMouseEnter = (setOpen) => {
    if (dropdownTimeout) clearTimeout(dropdownTimeout);
    setOpen(true);
  };

  const handleMouseLeave = (setOpen) => {
    setDropdownTimeout(setTimeout(() => setOpen(false), 100)); // Delay hiding
  };

  return (
    <nav>
      {/**  desktop view navbar */}
      <div className="flex items-center justify-center">
        <div
          className={`bg-[#0b58a5]  py-2 px-4 hidden lg:flex justify-around items-center text-white text-sm md:text-xs lg:text-xs xl:text-xs 2xl:text-sm transition-all duration-300 z-50 
          ${isScrolled ? "w-full fixed top-0 rounded-none z-50 left-0" : "top-10 fixed w-8/10 rounded-t-xl"}`}
        >
          <a href="/patients">For Patients</a>
          <a href="/careers">Careers</a>
          <a href="/tenders">Tenders</a>
          <a href="/questions">FAQs</a>
          <a href="#" className="bg-blue-100 text-black px-3 py-1 rounded-full ">
           Call :  0723 721 316
          </a>

        </div>
      </div>

      <div className="flex items-center justify-center">
        <div
          className={`bg-white px-4 hidden  lg:flex justify-between items-center text-sm md:text-xs lg:text-xs xl:text-xs 2xl:text-sm transition-all duration-300 z-50 
          ${isScrolled ? "w-full fixed top-10 rounded-none shadow-xl z-50 left-0 " : "top-20 fixed w-8/10 rounded-b-xl shadow-xl"}`}
        >
          <a href="/home">
            <img src="/seh_logo.png" alt="logo" className="xl:w-[100px] xl:h-[50px] 2xl:w-[120px] 2xl:h-[65px] lg:w-[120px] lg:h-[65px]" />

          </a>
          <a href="/home" >Home</a>

          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter(setAboutOpen)}
            onMouseLeave={() => handleMouseLeave(setAboutOpen)}
          >
            <a href="/about" >
              <div className="flex items-center mx-3 ">
                About Us
                <FaChevronDown className="ml-1 w-4 h-4" />
              </div>
            </a>
            {aboutOpen && (
              <div className="absolute bg-white shadow-md mt-2 rounded-md p-2">
                <a href="/about/board" className="block px-4 py-2 hover:bg-gray-100">
                  Board
                </a>
                <a href="/about/management" className="block px-4 py-2 hover:bg-gray-100">
                  Management
                </a>
              </div>
            )}
          </div>

          <a href="/services">Services</a>

          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter(setBranchesOpen)}
            onMouseLeave={() => handleMouseLeave(setBranchesOpen)}
          >
            <a href="/branches" >
              <div className="flex items-center mx-3 ">
                Branches
                <FaChevronDown className="ml-1 w-4 h-4" />
              </div>
            </a>
            {branchesOpen && (
              <div className="absolute bg-white shadow-md mt-2 rounded-md p-2">

                <a href="/branches/kisumu" className="block px-4 py-2 hover:bg-gray-100">
                  Kisumu
                </a>
                <a href="/branches/eldoret" className="block px-4 py-2 hover:bg-gray-100">
                  Eldoret
                </a>
              </div>
            )}
          </div>

          <a href="/media">Media</a>
          <a href="/education" className="mx-2">Education</a>
          <a href="/involved">Get Involved</a>
          <a href="/contact" className="mx-2">Contact Us</a>
          <div className="w-[10vh]  item-center">
            <a href="/search" className="flex gap-2 items-center">
              <FaSearch size={20} className="text-black " />
            </a>
          </div>
        </div>
      </div>

      {/**  Mobile and tablet view navbar */}
      <div className=" text-white fixed top-0 z-50 shadow-lg w-screen text-sm  block lg:hidden">

        <div className=" bg-[#0b58a5] flex justify-around items-center py-1 border-b border-gray-200 bg-[#0b58a5]">
          <a href="/patients" className="text-white hover:text-gray-300">For Patients</a>
          <span className="bg-blue-100 text-black px-3 py-1 rounded-full text-sm" >Call : 0723 721 316 </span>
        </div>

        <div className="flex justify-between items-center px-4 py-1 bg-white shadow-md">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-black">
            <FaBars size={24} />
          </button>
          <div className="flex justify-center w-full">
            <img src="/seh_logo.png" alt="logo" className="h-12" />
          </div>
          <a href="/search" className="flex gap-2 items-center">
            <FaSearch size={20} className="text-black mr-3" />
          </a>
        </div>

        {menuOpen && (

          <div className="bg-gray-50 p-4 shadow-xl text-black rounded-b-lg w-1/2 block lg:hidden">

            <a href="/home" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaHome /> Home
            </a>
            <div className="flex items-center justify-between py-2 hover:bg-gray-300 rounded cursor-pointer" >
              <a href="/about" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
                <FaInfoCircle /> About Us
              </a>

              <div onClick={() => setAboutOpen(!aboutOpen)}>
                <FaChevronDown className="mr-5 w-4 h-4" />
              </div>

            </div>
            {aboutOpen && (
              <div className="pl-6 bg-gray-400 rounded-md">
                <a href="/about/board" className="block py-1 hover:bg-gray-300 my-2">Board</a>
                <a href="/about/management" className="block py-1 hover:bg-gray-300 my-2">Management</a>

              </div>
            )}
            <a href="/services" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              < FaFirstAid /> Services
            </a>
            <div className="flex items-center justify-between py-2 hover:bg-gray-300 rounded cursor-pointer" >
              <a href="/branches" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
                <FaMapMarkedAlt /> Branches
              </a>
              <div onClick={() => setBranchesOpen(!branchesOpen)}>
                <FaChevronDown className="mr-5 w-4 h-4" />
              </div>

            </div>
            {branchesOpen && (
              <div className="pl-6 bg-gray-400 rounded-md">
                <a href="/branches/kisumu" className="block py-1 hover:bg-gray-300 my-2">Kisumu</a>
                <a href="/branches/eldoret" className="block py-1 hover:bg-gray-300 my-2">Eldoret</a>
              </div>
            )}
            <a href="/media" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaPhotoVideo /> Media
            </a>
            <a href="/education" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaChalkboardTeacher /> Education & Training
            </a>
            <a href="/involved" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaHandsHelping /> Get Involved
            </a>
            <a href="/patients" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaUserInjured /> For Patients
            </a>
            <a href="/careers" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaBriefcase /> Careers
            </a>
            <a href="/tenders" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaFileContract /> Tenders
            </a>
            <a href="/questions" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaQuestionCircle /> FAQs
            </a>
            <a href="/contact" className="flex items-center gap-2 py-2 hover:bg-gray-300 rounded">
              <FaEnvelope /> Contact Us
            </a>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
