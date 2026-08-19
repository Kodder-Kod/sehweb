
"use client"

import Navbar from '@/app/componets/navbar/page';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from "framer-motion";


const jobs = [
];



const Career = () => {

    const [isOpen, setIsOpen] = useState(false); // Modal state

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 6; // Number of jobs per page

    // Filter jobs based on search input
    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination Logic
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
    const startIndex = (currentPage - 1) * jobsPerPage;
    const currentJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);




    const [selectedJob, setSelectedJob] = useState(null);

    const handleApplyClick = (job) => {
        setSelectedJob(job);
        setIsOpen(true);
    };

    return (
        <div>
            <div className=" h-[60vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[60%] w-full">
                    <Image
                        src="/website/career.jpg"
                        alt="career"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_40%]"
                    />

                    {/* Optional dark overlay for contrast */}
                    <div
                        className="absolute inset-0 z-0"
                        style={{
                            background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0) 50%)',
                        }}
                    />
                </div>
                <div className='h-full' >
                    {/* Navbar */}
                    <Navbar />

                    <div className="relative  h-full flex items-center justify-start md:px-30">
                        {/* Centered Content */}
                        <div className="z-10 text-left text-white px-4">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Careers</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>


            <div className="bg-white h-[auto] p-6">
                <div className="w-full sm:max-w-[75%] m-auto bg-white rounded-lg sm:p-2">
                    <h2 className="text-2xl sm:text-3xl   text-center  font-bold text-[#0b58a5]  mb-6"></h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-16  items-center">

                        <div>
                            <Image
                                src="/hero/mboka.jpg"
                                alt="career pic "
                                width={300}
                                height={300}
                                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-xl mx-auto"

                            />
                        </div>
                        <div
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                        >
                            <p className="text-black mb-4">
                                Sabatia Eye Hospital is committed to excellence in eye care and is always looking for talented professionals to join our team. We offer a dynamic work environment where passion and expertise come together to transform lives.
                            </p>
                            <p className="text-black mb-4">
                                Our hospital provides exciting career opportunities across various fields, including ophthalmology, nursing, administration, and support services.
                            </p>


                        </div>
                    </div>
                </div>
            </div>

            <div className="relative w-full h-auto bg-blue-100 py-8">
                <div className="absolute inset-0 pointer-events-none">
                    {[
                        // Enhanced Top-left corner (Fading to South-East)
                        { top: 0, left: 0, count: 16, scaleDir: 1, opacityDir: 1 },
                        // Top-right corner (Fading to South-West)
                        { top: 0, right: 0, count: 16, scaleDir: -1, opacityDir: 1 },
                        // Bottom-left corner (Fading to North-East)

                        // Bottom-right corner (Fading to North-West)

                    ].map((pos, index) => (
                        <div
                            key={index}
                            className="absolute grid grid-cols-4 grid-rows-4 gap-1"
                            style={pos}
                        >
                            {Array.from({ length: pos.count }).map((_, hexIndex) => (
                                <div
                                    key={hexIndex}
                                    className="flex items-center justify-center"
                                    style={{
                                        transform: `scale(${1 - hexIndex * 0.05 * pos.scaleDir})`,
                                        opacity: 0.6 - hexIndex * 0.05 * pos.opacityDir,
                                    }}
                                >
                                    <div
                                        className="w-10 h-10 bg-blue-300"
                                        style={{
                                            clipPath:
                                                'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                                        }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="max-w-6xl mx-auto sm:py-3 p-2">
                    {/* Page Title */}
                    <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">Job Listings</h2>

                    {/* Search Bar */}
                    <div className="flex justify-center mb-6 sm:px-0 px-6">
                        <input
                            type="text"
                            placeholder="Search for jobs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full max-w-xl p-3 border border-gray-800 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {/* Job Listings */}
                    <div className="space-y-3">
                        {currentJobs.length > 0 ? currentJobs.map((job, index) => (


                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.3 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.7, delay: index * 0.1 }}
                                className="bg-white shadow-2xl p-6 rounded-2xl flex justify-between items-center"
                            >
                                {/* Job Details */}
                                <div>
                                    <h3 className="text-lg sm:text-md font-semibold">{job.title}</h3>
                                    <p className="text-gray-500 text-sm">{job.company} - {job.location}</p>
                                    <div className="mt-1 sm:mt-2 flex flex-wrap gap-1">
                                        {job.skills.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="sm:px-3 px-2 py-1 bg-blue-100 text-[#0b58a5] text-sm rounded-full"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Job Type & Apply Button */}
                                <div className="items-center">
                                    <p className="text-md text-black font-bold mb-2">{job.type}</p>

                                    <button
                                        onClick={() => handleApplyClick(jobs[index])}
                                        className="mt-4 px-4 py-2 bg-[#0b58a5] text-white rounded-xl hover:bg-blue-100 hover:text-black text-md"
                                    >
                                        Apply
                                    </button>
                                </div>
                            </motion.div>

                        )) : (
                            <div className="flex flex-col items-center justify-center py-10 text-center">
                                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8 text-gray-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 16h8M8 12h8m-8-4h8M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-semibold text-black">No Jobs Found</h2>
                                <p className="text-black mt-1">Check back later for new opportunities.</p>
                            </div>

                        )}
                    </div>

                    

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="flex justify-center mt-6 space-x-4">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`px-4 py-2 rounded-lg ${currentPage === 1 ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-100 hover:text-black'}`}
                            >
                                Prev
                            </button>

                            <span className="px-4 py-2 bg-gray-100 rounded-lg">
                                Page {currentPage} of {totalPages}
                            </span>

                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2 rounded-lg ${currentPage === totalPages ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#0b58a5] text-white hover:bg-blue-100 hover:text-black'}`}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>

            </div>

            {isOpen && selectedJob && (

                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 flex items-center justify-center z-100 backdrop-blur-sm bg-black/30 sm:overflow-hidden  ">
                    <div className="flex items-center justify-center overflow-y-auto max-h-[95vh]  sm:p-0 pt-100">
                        <div className="bg-white shadow-lg rounded-2xl  overflow-hidden max-w-4xl w-full  grid grid-cols-1 md:grid-cols-2">
                            {/* Left Side - Job Details */}

                            <div className="p-8 bg-[#0b58a5] text-white flex flex-col justify-center ">
                                <h2 className="sm:text-2xl text-xl font-bold">{selectedJob.title}</h2>
                                <p className="mt-2 text-gray-200 text-md">{selectedJob.description}</p>

                                <h3 className="mt-6  text-lg sm:text-xl font-semibold">Responsibilities</h3>
                                <ul className="mt-2 list-disc list-inside text-gray-200 space-y-1 text-md">
                                    {selectedJob.responsibilities.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>

                                <h3 className="mt-6 text-lg sm:text-xl font-semibold">Qualifications</h3>
                                <ul className="mt-2 list-disc list-inside text-gray-200 space-y-1 text-md">
                                    {selectedJob.qualifications.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Right Side - How to Apply */}
                            <div className="p-8 bg-white flex flex-col justify-center">
                                <h2 className="sm:text-2xl text-xl font-bold text-gray-800">How to Apply</h2>
                                <p className="mt-4 text-gray-600 text-md">Send your cover letter and CV to:</p>
                                <p className="mt-2 text-blue-600 font-semibold text-md">recruitment@sabatiaeyehospital.org</p>

                                <p className="mt-6 text-gray-600 text-md">Make sure to include:</p>
                                <ul className="mt-2 list-disc list-inside text-gray-600 space-y-1 text-md">
                                    <li>Your updated CV.</li>
                                    <li>A cover letter explaining why you’re a great fit.</li>
                                    <li>Portfolio or samples of previous projects (if available).</li>
                                </ul>


                            </div>
                        </div>
                    </div>

                </div>

            )}
        </div>
    )
}

export default Career