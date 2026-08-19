"use client";

import Navbar from '@/app/componets/navbar/page';
import Image from 'next/image';
import { motion, useAnimation, useInView } from "framer-motion";


const people = [
    {
        name: "Alfred M. Lulu",
        position: "Chairman to the board",
        image: "/board/Chairman.jpg",
    },
    {
        name: "Pape R. Sembi",
        position: "Chair Board Finance Committee",
        image: "/board/Lions.png",
    },
    {
        name: "Priscilla Muhonja",
        position: "Member",
        image: "/board/Priscilla_Muhonja.jpg",
    },
  
      {
        name: "Florence Mbaya",
        position: "Member",
        image: "/board/Florence_Mbaya6.png",
    },
    {
        name: "Were Wycliffe",
        position: "Secretary to the Board",
        image: "/website/ceo2.jpg",
    },
    {
        name: "Mehta Ramesh",
        position: "Member",
        image: "/board/ramesh8.png",
    },
     {
        name: "Ephraim M. Ludeki",
        position: "Member",
        image: "/board/ludeki9.png",
    },
        {
        name: "Bernard Eboso",
        position: "Member",
        image: "/board/eboso5.png",
    },
];



const Board = () => {

    return (
        <div>
            <div className=" h-[60vh] font-sans ">
                {/* Background Image */}

                <div className="absolute inset-0 h-[60%] w-full">
                    <Image
                        src="/hero/board_wall.jpg"
                        alt="board"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_50%]"
                    />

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

                    <div className="relative h-full flex items-center justify-start md:px-30">
                        {/* Centered Content */}
                        <div className="z-10 text-left text-white px-4">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Board Members</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Board of Members */}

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
                                width={600}
                                height={600}
                        className='object-fill'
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

export default Board