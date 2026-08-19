"use client"

import Navbar from '@/app/componets/navbar/page';
import Image from 'next/image';
import { useState } from 'react';


const Tenders = () => {

   const tenders = [
  {
    date: "15 January 2026",
    title: "Expression of Interest – External Audit Services",
    deadline: "31 January 2026",
    status: "Closed",
    file: "/tender/Expression_of_Interest_SEH_2026.pdf",
  },
 
];


    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const tendersPerPage = 10;

    const filteredTenders = tenders.filter((tender) =>
        tender.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const indexOfLastTender = currentPage * tendersPerPage;
    const indexOfFirstTender = indexOfLastTender - tendersPerPage;
    const currentTenders = filteredTenders.slice(indexOfFirstTender, indexOfLastTender);

    return (
        <div>
            <div className=" h-[60vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[60%] w-full">
                    <Image
                        src="/hero/tender.jpg"
                        alt="Tender"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_75%]"
                    />
                </div>
                <div className='h-full' >
                    {/* Navbar */}
                    <Navbar />

                    <div className="relative  h-full flex items-center justify-start md:px-30">
                        {/* Centered Content */}
                        <div className="z-10 text-left text-white px-4">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Tenders</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>


            <div className="bg-white h-auto p-6">
                <div className="w-full sm:max-w-[75%] m-auto  bg-white rounded-lg sm:p-8">
                    <h2 className="text-2xl sm:text-3xl   text-center  font-bold text-blue-900 mb-6"></h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-16 items-center ">

                        <div>
                            <Image
                                src="/website/tender.jpg"
                                alt="Seh_pic"
                                width={300}
                                height={300}
                                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-full mx-auto"

                            />
                        </div>
                        <div
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                        >
                            <p className="text-black mb-4">
                                Sabatia Eye Hospital invites eligible suppliers and service providers to participate in our tendering process. We are committed to transparency and fairness in procurement.
                            </p>
                            <p className="text-black mb-4">
                                Opportunities include the supply of medical equipment, pharmaceuticals, and general services. Interested parties can access tender documents through our procurement office or here on our website.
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
                                        opacity: 0.3 - hexIndex * 0.05 * pos.opacityDir,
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

                <div className="max-w-5xl mx-auto p-4">
                    <h1 className="text-xl sm:text-2xl font-bold m-5">Latest Tenders</h1>
                    <input
                        type="text"
                        placeholder="Search tenders..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full p-2 border rounded-xl mb-4"
                    />

                    <div className="space-y-4">
                        {currentTenders && currentTenders.length > 0 ? (
                            currentTenders.map((tender, index) => (
                                <div key={index} className="border-b pb-2">
                                    <p className="text-black text-sm">Notice Date: {tender.date}</p>
                                    <p className="text-md font-semibold">{tender.title}</p>
                                    <p className="text-black text-sm">Deadline: {tender.deadline}</p>
                                    <div className="text-black text-sm flex items-center">
                                        <span>Status:</span>
                                        <span
                                            className={`text-white text-sm px-3 py-1 rounded-md ml-2 ${tender.status === "Open" ? "bg-green-500" : "bg-red-500"
                                                }`}
                                        >
                                            {tender.status}
                                        </span>
                                    </div>
                                    <a
                                        href={tender.file} 
                                         download
                                        className="text-blue-600 underline"
                                    >
                                        Download
                                    </a>
                                </div>
                            ))
                        ) : (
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
                                <h2 className="text-lg font-semibold text-black">No Tenders Found</h2>
                                <p className="text-black mt-1">Check back later for new opportunities.</p>
                            </div>
                        )}

                    </div>
                    <div className="flex justify-between mt-4">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <span>Page {currentPage}</span>
                        <button
                            onClick={() => setCurrentPage((prev) => (indexOfLastTender < filteredTenders.length ? prev + 1 : prev))}
                            disabled={indexOfLastTender >= filteredTenders.length}
                            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Tenders