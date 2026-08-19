"use client";

import Navbar from "@/app/componets/navbar/page"
import Image from 'next/image';

import { motion, useAnimation, useInView } from "framer-motion";


const people = [
    {
        name: "Were Wycliffe",
        position: "Chief Excutive Officer",
        image: "/website/ceo2.jpg",
    },
    {
        name: "Savala Indiazi",
        position: "Finance and Administration Manager",
        image: "/website/finance_manager.jpg"
    },
    {
        name: "Dr. Kitsao Gona ",
        position: "Medical Director",
        image: "/website/doc_admin1.jpg"
    },
    {
        name: "Ebby Adekhera",
        position: "Nurse Officer-in-Charge",
        image: "/website/nurse_admin1.jpg"
    },
    {
        name: "Annette Mwangale",
        position: "Human Resource Officer",
        image: "/website/hr3.png"
    },
];



const Manage = () => {

    return (
        <div>
            <div className=" h-[60vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[55%] w-full">
                    <Image
                        src="/hero/board_hero.jpg"
                        alt="board hero"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_20%]"
                    />

                </div>
                <div className='h-full' >
                    {/* Navbar */}
                    <Navbar />

                    <div className="relative  h-full flex items-center justify-start md:px-30">
                        {/* Centered Content */}
                        <div className="z-10 text-left text-white px-4">
                            <h1 className="text-3xl md:text-5xl  font-extrabold text-shadow-lg ">Hospital Management Committee Members</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hospital Management */}


            <div className="py-5 px-6 w-[75%] mx-auto h-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {people.map((person, index) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.1 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.7, delay: index * 0.1 }}
                            key={index}
                            className="relative h-48 md:h-64 rounded-2xl shadow-md overflow-hidden"
                        >
                            <Image
                                src={person.image}
                                alt={person.name}
                                width={400}
                                height={400}
                                className="object-fill"
                            />

                            <div className="absolute bottom-0 left-0 w-full text-white p-4 bg-gradient-to-t from-black to-transparent">
                                <h3 className="text-lg md:text-xl font-bold">{person.name}</h3>
                                <p className="text-md font-medium">{person.position}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default Manage