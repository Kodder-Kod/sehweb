"use client";

import Navbar from "@/app/componets/navbar/page";
import React, { useState } from "react";
import Image from 'next/image';
import { motion } from "framer-motion";


const services = [
    {
        title: "General Ophthalmology",
        description: "Comprehensive eye care services, including diagnosis, treatment, and management of various eye conditions.",
        image: "/website/ophthalmology.jpg",
        link: "#",
    },
    {
        title: "Paediatric Ophthalmology",
        description: "Specialized eye care for children, including early detection and treatment of vision problems.",
        image: "/website/child_service.png",
        link: "#",
    },
    {
        title: "Cataract Surgery",
        description: "Restoring vision through advanced cataract surgery, ensuring clear sight for a better quality of life.",
        image: "/website/surgery_hero.JPG",
        link: "#",
    },
    {
        title: "Squint Surgery",
        description: "Correcting eye misalignment to improve vision, depth perception, and overall eye health.",
        image: "/website/squint_service.png",
        link: "#",
    },
    {
        title: "Low Vision Therapy",
        description: "Helping individuals with vision impairments maximize their remaining sight through specialized therapy and assistive devices.",
        image: "/website/vision_service.JPG",
        link: "#",
    },
    {
        title: "Optical Services",
        description: "Providing prescription glasses, contact lenses, and professional eye exams to enhance visual clarity.",
        image: "/website/optical_service_2.JPG",
        link: "#",
    },
];


const branches = {

    Eldoret: {
        name: 'Sabatia Eye Hospital - Eldoret Clinic',
        address: 'Sagaas Center, 4th Floor (Opp. the Regional Blood Transfusion Centre, next to AIC Fellowship)',
        hours: 'Mon - Fri: 9:00 AM - 5:00 PM | Weekends: 9:00 AM - 1:00 PM | Public Holidays: Flexible',
        email: 'eldoret@sabatiaeyehospital.org',
        phone: '0707650804',
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.657870467574!2d35.27383414407926!3d0.5138450981473305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x178101000448c093%3A0xbdcaf1003fddd9f6!2sSabatia%20Eye%20Hospital%20Eldoret%20Clinic!5e0!3m2!1sen!2ske!4v1768469855783!5m2!1sen!2ske" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade'
    },

};


const Eldoret = () => {
    const [activeBranch, setActiveBranch] = useState('Eldoret');
    const branch = branches[activeBranch];


    return (
        <div>
            <div className=" h-[60vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[65%] w-full">
                    <Image
                        src="/hero/eld_branch.JPG"
                        alt="eld branch"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_20%]"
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
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Eldoret Branch</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero section Eldorect  */}

            <div className="bg-white h-auto p-6">

                <div className="w-full sm:max-w-[90%] m-auto  bg-white rounded-lg sm:p-8">
                    <h2 className="text-2xl sm:text-3xl   text-center   font-bold text-blue-900 mb-6">Eldoret Clinic</h2>
                    <div className="grid md:grid-cols-2  gap-5 md:gap-10 lg:gap-16 items-center ">
                        <div>
                            <Image
                                src="/website/eld.jpg"
                                alt="Seh_pic"
                                width={600}
                                height={600}
                                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-xl mx-auto"
                            />
                        </div>
                        <div
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                        >
                            <p className="text-black leading-relaxed mb-4">
                                Located at <span className="font-semibold">Sagaas Center, 4th Floor</span>, opposite the <span className="font-semibold"> Regional Blood Transfusion Centre</span> and next to AIC Fellowship, our Eldoret Clinic is easily accessible for eye care services.
                            </p>
                            <p className="text-black leading-relaxed">
                                Since its official opening on <span className="font-semibold">29th July 2021</span>, the clinic has been instrumental in improving eye care in <span className="font-semibold">Uasin Gishu County </span> and beyond. Our committed team ensures that patients receive high-quality, affordable eye treatment in a welcoming environment.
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


                {/* Services Eldoret Clinic */}

                <div className="sm:py-5 px-6 w-full sm:w-[75%] mx-auto h-auto">
                    <h2 className=" text-2xl sm:text-3xl   text-center  font-bold text-blue-900 m-10">Our Services</h2>
                    <div className=" grid grid-cols-1 md:grid-cols-3 gap-10 ">
                        {services.map((service, index) => (
                            <motion.div
                                initial={{ opacity: 0, x: 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.7, delay: index * 0.1 }}
                                key={index} className="bg-white shadow-md rounded-2xl ">
                                <div className="p-3 pb-0">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        width={180} // You can specify the width here
                                        height={120} // You can specify the height here
                                        className="w-full h-48 object-cover rounded-md mb-4" // Optional: You can still use Tailwind classes if needed
                                    />

                                </div>

                                <div className="pb-5 px-5">
                                    <h3 className="text-xl font-semibold text-blue-900 mb-2 ">{service.title}</h3>
                                    <p className="text-black">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>



            <div className="flex flex-col md:flex-row bg-white rounded-xl overflow-hidden max-w-7xl mx-auto my-8">
                {/* Left: Details */}
                <div className="md:w-1/2 p-6 space-y-4">
                    <div className="flex space-x-2 mb-4">
                        {Object.keys(branches).map((key) => (
                            <button
                                key={key}
                                className={`px-4 py-1 rounded-full text-sm ${activeBranch === key
                                    ? 'bg-[#0b58a5] text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-blue-100'
                                    }`}
                                onClick={() => setActiveBranch(key)}
                            >
                                {key}
                            </button>
                        ))}
                    </div>

                    <h2 className="text-xl font-bold text-[#0b58a5]">{branch.name}</h2>
                    <p><strong>Address:</strong> {branch.address}</p>
                    <p><strong>Working Hours:</strong> {branch.hours}</p>
                    <p><strong>Email:</strong> {branch.email}</p>
                    <p><strong>Phone:</strong> {branch.phone}</p>
                </div>

                {/* Right: Map */}
                <div className="md:w-1/2 h-[300px] md:h-[350px] rounded-xl">
                    <iframe className="rounded-xl"
                        src={branch.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Location Map"
                    />
                </div>
            </div>

        </div>
    )
}

export default Eldoret