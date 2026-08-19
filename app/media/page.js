"use client";

import Navbar from '@/app/componets/navbar/page';
import Image from 'next/image';
import React, { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';


const news = [

    {
        title: "World Sight Day",
        description: "World Sight Day, observed annually on the second Thursday of October, is a global event meant to draw attention to blindness and vision impairment.",
        image: "/news/sight_day.JPG",
        link: "#",
    },
    {
        title: "Our Client Success Stories",
        description: "Explore inspiring success stories and heartfelt testimonials that showcase the life-changing impact of our comprehensive eye care service.",
        image: "/news/client.JPG",
        link: "#",
    },
    {
        title: "OSUC Learning and Training",
        description: "Sabatia Eye Hospital offers Ophthalmic Skills Upgrading Course (OSUC), a 12-week program designed to enhance knowledge and practical skills of eye care professionals.",
        image: "/website/osuc_students.JPG",
        link: "#",
    },
    {
        title: "Glaucoma Awareness Month",
        description: "Glaucoma Awareness Month is observed in January each year. This month-long campaign aims to raise awareness about glaucoma.",
        image: "/news/glaucoma.JPG",
        link: "#",
    },

    {
        title: "Cataract Awareness Month",
        description: "June is observed as Cataract Awareness Month to highlight the impact of cataracts and promote understanding, prevention, and treatment of this leading cause of blindness globally.",
        image: "/news/cataract.JPG",
        link: "#",
    },
];




const topics = [
    { title: "Staff", images: ["/media/staff/staff1.JPG", "/media/staff/staff2.JPG", "/media/staff/staff3.JPG", "/media/staff/staff4.JPG", "/media/staff/staff5.JPG", "/media/staff/staff6.JPG", "/media/staff/staff9.JPG", "/media/staff/staff8.JPG", "/media/staff/staff11.JPG", "/media/staff/staff10.JPG"] },
    { title: "Our Facilities", images: ["/media/buildings/build1.JPG", "/media/buildings/build2.JPG", "/media/buildings/build3.JPG", "/media/buildings/build4.JPG", "/media/buildings/build5.JPG", "/media/buildings/build6.JPG", "/media/buildings/build7.JPG", "/media/buildings/build8.JPG", "/media/buildings/build9.JPG", "/media/buildings/build10.JPG"] },
    { title: "Outreach Programs", images: ["/media/camp/camp1.JPG", "/media/camp/camp2.JPG", "/media/camp/camp3.JPG", "/media/camp/camp4.JPG", "/media/camp/camp5.JPG", "/media/camp/camp6.JPG", "/media/camp/camp7.JPG", "/media/camp/camp8.JPG", "/media/camp/camp9.JPG", "/media/camp/camp10.JPG"] },

];

const reports = {
    2018: {
        text: "Our annual report 2018 included a message from the chairman and CEO, eye care service provision, the establishment of Sabatia Eye Hospital, board of directors, hospital’s head of department, partnership developments, hospital management committee members, audited financial statement as of 31st December 2018, challenges, and other partners.",
        image: "/website/report_2018.png",
        file: "/pdf/report_2018.pdf"
    },
    2019: {
        text: "Our annual report 2019 included a message from the chairman and CEO, future plans, challenges, eye care service provision, the establishment of Sabatia Eye Hospital, board of directors, hospital’s head of department, partnership developments, and hospital management committee members.",
        image: "/website/report_2019.png",
        file: "/pdf/report_2019.pdf"
    },
    2020: {
        text: "Year 2020 is one we would all want to forget very fast. Despite the tough times posed by COVID-19, Sabatia Eye Hospital managed to regain its footing, though operations were significantly affected. The total number of patients seen at the Base Hospital dropped by 18% while surgeries declined by 31%, compared to 2019.",
        image: "/website/report_2020.png",
        file: "/pdf/report_2020.pdf",
    },
    2021: {
        text: "The 2021 report highlighted the state of eye health in Kenya, noting that eye care service provision remained insufficient to meet rising demand. An estimated 250,000 Kenyans were blind and 750,000 had low vision, with over 80% of blindness being preventable or treatable. Cataract and Trachoma were identified as the leading causes, accounting for more than 62% of cases. The report stressed the challenges of access, awareness, and limited providers, while reinforcing Sabatia Eye Hospital’s role in bridging these gaps through affordable services and outreach.",
        image: "/website/report_2021.jpg",
        file: "/pdf/report_2021.pdf"
    },
    2023: {
        text: "The 2023 annual report focused on resilience, expansion, and service consolidation. Sabatia Eye Hospital continued to strengthen its role as a leading referral eye hospital in Western Kenya. The report showcased growth in partnerships, improved clinical service delivery, and expansion of satellite services like Kisumu Clinic. It emphasized efficiency, adoption of new technologies, and building capacity to manage the increasing patient load while maintaining affordability and quality care.",
        image: "/website/report_2023.jpg",
        file: "/pdf/report_2023.pdf"
    },
    2024: {
        text: "The 2024 report demonstrated a strong post-COVID recovery and marked improvements in performance. Sabatia Eye Hospital recorded significant growth in patient numbers, surgeries, and outreach activities compared to 2020 and 2021. The report underscored progress in cataract surgeries, paediatric eye care, and low vision rehabilitation. It also highlighted digital transformation, adoption of telemedicine, and stronger collaborations with partners. Staffing levels and infrastructure were expanded, reinforcing Sabatia’s vision of becoming a centre of excellence in eye health in the region.",
        image: "/website/report_2024.jpg",
        file: "/pdf/report_2024.pdf"
    },

};



const Media = () => {


    const [selectedYear, setSelectedYear] = useState(2018); // Default latest year

    return (
        <div className='bg-white'>

            <div className=" h-[70vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[65%] w-full">
                    <Image
                        src="/hero/media.jpg"
                        alt="Media"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_28%]"
                    />

                    {/* Gradient Overlay */}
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
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Media</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>



            <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 15000, disableOnInteraction: false }}
                loop
                pagination={{ clickable: true }}
                className="w-full  h-auto "
            >
                {topics.map((topic, index) => (
                    <SwiperSlide key={index}>
                        <div className="w-full text-center mb-4">
                            <h1 className="text-2xl sm:text-3xl   text-center  font-bold text-[#0b58a5] rounded-lg  inline-block">
                                {topic.title}
                            </h1>
                        </div>

                        <div className="relative w-full h-full flex flex-col items-center justify-center bg-white p-6">

                            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-full">
                                {topic.images.map((src, imgIndex) => (
                                    <div
                                        key={imgIndex}
                                        className={`overflow-hidden rounded-lg shadow-lg 
                  ${imgIndex % 6 === 0 ? "col-span-2 row-span-2" : "col-span-1"} 
                  flex items-center justify-center`}
                                    >
                                        <Image
                                            src={src}
                                            alt={`Gallery ${imgIndex + 1}`}
                                            width={800} // You can specify the width here
                                            height={600}
                                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* The News Room */}

            <div className="relative w-full h-auto bg-blue-100 py-8">
                <div className="absolute inset-0 overflow-hidden">
                    {[
                        // Enhanced Top-left corner (Fading to South-East)
                        { top: 0, left: 0, count: 16, scaleDir: 1, opacityDir: 1 },
                        // Top-right corner (Fading to South-West)
                        { top: 0, right: 0, count: 16, scaleDir: -1, opacityDir: 1 },
                        // Bottom-left corner (Fading to North-East)
                        { bottom: 0, left: 0, count: 16, scaleDir: 1, opacityDir: -1 },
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
                                        opacity: 0.95 - hexIndex * 0.05 * pos.opacityDir,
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

                <div className="h-auto bg-blue-100 ">
                    <div className="w-[85%] mx-auto">
                        <h2 className="text-2xl sm:text-3xl   text-center  font-bold text-black text-center mb-6 relative z-10">Latest Events & News</h2>
                        <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-5 sm:gap-3 mt-10 relative z-10">
                            {news.map((service, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-white shadow-2xl rounded-2xl"
                                    initial={{ opacity: 0, x: 100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                >
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        width={180} // You can specify the width here
                                        height={120}
                                        className="w-full h-48 md:56 object-cover rounded-t-2xl mb-4"
                                    />

                                    <div className="p-4 sm:p-4">
                                        <h3 className="text-lg  font-semibold text-[#0b58a5] mb-2">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm sm:text-md text-black leading-relaxed">
                                            {service.description}
                                        </p>
                                        <a
                                            href={service.link}
                                            className="text-blue-600 font-semibold mt-3 sm:mt-4 inline-block text-sm "
                                        >
                                            Learn more →
                                        </a>
                                    </div>

                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>
            <div className="bg-white min-h-auto p-6">
                <h1 className="text-2xl sm:text-3xl   text-center  font-bold text-center text-blue-900 mb-6">Annual Reports</h1>

                {/* Tab Design for Year Selection */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="flex flex-wrap justify-center gap-2 mb-6"
                >
                    {Object.keys(reports).map((year, index) => (
                        <motion.button
                            key={year}
                            onClick={() => setSelectedYear(year)}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: false, amount: 0.2 }}
                            className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm sm:text-md ${selectedYear === year
                                ? "bg-[#0b58a5] text-white shadow-md"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-200 hover:text-blue-600"
                                }`}
                        >
                            {year}
                        </motion.button>
                    ))}
                </motion.div>
                {/* Report Display Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className=" w-full sm:max-w-6xl mx-auto bg-white"
                >
                    {/* Report Details */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-1 items-center'>

                        {/* Text Section */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: false, amount: 0.2 }}

                        >
                            <h2 className="hidden md:block text-xl sm:text:2xl font-bold text-blue-900 mb-4">
                                Annual Report {selectedYear}
                            </h2>
                            <p className="text-md text-black mb-7  sm:my-15 p-1 ">{reports[selectedYear].text}</p>

                            {/* Download Button */}
                            <div className="flex justify-center md:justify-start">
                                <a
                                    href={reports[selectedYear].file}
                                    download
                                    className="bg-[#0b58a5] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                                >
                                    Download {selectedYear} Report
                                </a>
                            </div>
                        </motion.div>

                        {/* Image Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            <Image
                                src={reports[selectedYear].image}
                                alt={`Annual Report ${selectedYear}`}
                                width={300}
                                height={250}
                                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300  mx-auto"
                            />
                        </motion.div>
                    </div>
                </motion.div>

            </div>

        </div>
    )
}

export default Media