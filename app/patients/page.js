'use client';

import Navbar from '@/app/componets/navbar/page';
import Image from 'next/image';
import { motion } from "framer-motion";


const customers = [


    { name: "Britam", logo: "/insurance/britam.webp" },
    { name: "SHA", logo: "/insurance/sha.png" },
    { name: "Minet", logo: "/insurance/minet.jpg" },
    { name: "APA", logo: "/insurance/apa.png" },
    { name: "KCB", logo: "/insurance/kcb.jpg" },

    { name: "First Assurance", logo: "/insurance/first-assurance.jpg" },
    { name: "GA", logo: "/insurance/ga.png" },
    { name: "Co-op", logo: "/insurance/coop.webp" },
    { name: "AAR", logo: "/insurance/aar.png" },
    { name: "Heritage", logo: "/insurance/heritage.jpg" },
    { name: "Jubilee", logo: "/insurance/jubilee.png" },
    { name: "Defmis", logo: "/insurance/defmis.png" },

    { name: "Liaison", logo: "/insurance/liason.jpg" },
    { name: "CIC", logo: "/insurance/cic.png" },
    { name: "Kenya Alliance", logo: "/insurance/kenya.png" },
    { name: "Old Mutual", logo: "/insurance/old_mutual.png" },
    { name: "Madison", logo: "/insurance/madison.png" },
];


const branches = [

    {
        name: "Eldoret Clinic",
        hours: [{ day: "Monday to Friday", time: "9:00 AM - 5:00 PM" },
        { day: "Weekends", time: "9:00 AM - 1:00 PM" },
        { day: "Public Holidays ", time: "Flexible" },
        ],
        contact: {
            phone: ["+254707650804"],
            email: ["eldoret@sabatiaeyehospital.org"],
        },
    },
    {
        name: "Base Hospital - Sabatia ",
        hours: [
            { day: "Monday to Friday", time: "8:00 AM - 4:30 PM" },
            { day: "Weekends", time: "8:00 AM - 1:00 PM " },
            { day: "Public Holidays ", time: "8:00 AM - 1:00 PM" },
        ],
        contact: {
            phone: ["+254723721316"],
            email: ["info@sabatiaeyehospital.org"],
        },
    },
    {
        name: "Kisumu Clinic",
        hours: [
            { day: "Monday to Friday", time: "8:00 AM - 5:00 PM" },
            { day: "Weekends", time: "9:00 AM - 1:00 PM" },
            { day: "Public Holidays", time: "Flexible" },
        ],
        contact: {
            phone: ["+254776169926"],
            email: ["sabatia.kisumu@sabatiaeyehospital.org"],
        },
    },
];

const firstSteps = [
    "Pick a number at the Security Office",
    "Registration at the Records Office",
    "Make payment at the Accounts Office OR Insurance: Process at the Insurance Office",
    "Take Visual Acuity at the VA Room",
    "See a Doctor/Optometrist for Diagnosis/Refraction",
    "Present the prescription to the Pharmacist (Outpatients)",
    "Pay for drugs at the Accounts Office OR Insurance: Process at the Insurance Office",
    "Collect drugs / Glasses "
];

const Patients = () => {

    return (
        <div>
            <div className=" h-[60vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[65%] w-full">
                    <Image
                        src="/hero/patients.jpg"
                        alt="Media"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_18%]"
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
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">For Patients</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero section for patients */}

            <div className="bg-gray-100  h-auto p-6">
                <div className="w-full sm:max-w-[90%] m-auto  bg-gray-100  rounded-lg sm:p-8">
                    <h2 className="text-2xl sm:text-3xl   text-center font-bold text-blue-900 mb-6">Instruction for Patients</h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-16 items-center ">

                        <div>
                            <Image
                                src="/website/child_hero_2.JPG"
                                alt="Seh_pic"
                                width={600}
                                height={600}
                                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-xl mx-auto"

                            />
                        </div>
                        <div
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                        >

                            <p className="text-black  font-medium mb-4">
                                📌 <span className="font-bold">Referral Process:</span> Patients referred to Sabatia Eye Hospital are encouraged to bring recent medical reports along with a referral letter. After registration, they will be directed to the appropriate specialty clinic.
                            </p>
                            <p className="text-black  font-medium mb-4">
                                📌 <span className="font-bold">Returning Patients:</span> Always carry your patient card for every visit.
                            </p>
                            <p className="text-black font-medium">
                                📌 <span className="font-bold">Payment Policy:</span> All payments should be made at the accounts office, and a receipt must be collected.
                            </p>

                        </div>
                    </div>
                </div>
            </div>

            <div className="relative w-full h-auto bg-blue-100 py-8">
                <div className="absolute inset-0 overflow-hidden">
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

                {/* Accessing Services*/}
                <div className="relative text-white max-w-4xl mx-auto rounded-3xl shadow-xl overflow-hidden">
                    {/* Optimized Background Image */}
                    <div className="absolute inset-0 h-full w-full z-0">
                        <Image
                            src="/hero/patients.jpg"
                            alt="Timeline Background"
                            fill
                            quality={75}
                            priority={false}
                            className="object-cover object-center"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-[#0b58a5]/10 backdrop-brightness-75" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 py-10 px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl mx-auto"
                        >
                            <h2 className="text-3xl font-bold text-center mb-8 leading-relaxed tracking-tight">
                                Process of Accessing Services
                            </h2>

                            <div className="relative before:absolute before:left-1/2 before:top-0 before:bottom-0 before:w-1 before:bg-gray-100 /20">
                                {firstSteps.map((step, index) => {
                                    const isLeft = index % 2 === 0;

                                    return (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: false, amount: 0.3 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                            className={`flex flex-col sm:flex-row items-center ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                                                } ${index !== firstSteps.length - 1 ? "mb-7" : ""}`}
                                        >
                                            {/* Step Number Circle */}
                                            <div className="relative z-10 w-10 h-10 rounded-full bg-gray-100  text-[#0b58a5] font-bold flex items-center justify-center shadow-lg border-2 border-blue-200 ring-4 ring-[#0b58a5]">
                                                {index + 1}
                                            </div>

                                            {/* Connector */}
                                            <div className="hidden sm:block w-1 h-1 bg-gray-100 /30 mx-2" />

                                            {/* Card */}
                                            <div
                                                className={`w-full sm:w-[60%] mt-2 sm:mt-0 ${isLeft ? "sm:text-left" : "sm:text-right"
                                                    }`}
                                            >
                                                <div className="relative bg-[#0b58a5]/90 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 shadow-xl transition duration-300 hover:scale-[1.03] hover:shadow-2xl group">
                                                    <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-2">
                                                        Step {index + 1}
                                                    </h4>
                                                    <p className="text-white text-base font-medium leading-relaxed">
                                                        {step}
                                                    </p>
                                                    {/* Decorative Glow Line */}
                                                    <div
                                                        className={`absolute -z-1 w-full h-1 bg-gradient-to-r from-blue-400 via-white to-blue-400 blur-sm opacity-30 ${isLeft ? "left-0 bottom-0" : "right-0 bottom-0"
                                                            }`}
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </div>


            </div>

            {/* health Inssuarance*/}

            <div className="flex flex-col items-center py-5 px-6 rounded-xl">
                <h2 className="sm:text-3xl text-2xl font-bold text-[#0b58a5] pt-10 pb-7">Health Insurance</h2>

                {/* First row */}
                <motion.div
                    className="flex w-[90vw] gap-6 justify-center mt-4"
                    animate={{ x: ["0%", "20%", "0%", "-20%", "0%"] }}
                    transition={{ repeat: Infinity, duration: 35, ease: "easeInOut" }}
                >
                    {customers.slice(0, Math.ceil(customers.length / 3)).map((customer, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <Image
                                src={customer.logo}
                                alt={customer.name}
                                width={150}
                                height={100}
                                className="w-auto mx-10 h-14 sm:h-16 md:h-20 transition-transform duration-300 hover:scale-140"
                            />
                            <p className="m-3">{customer.name}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Second row */}
                <motion.div
                    className="flex w-[90vw] gap-6 justify-center mt-4"
                    animate={{ x: ["0%", "-20%", "0%", "20%", "0%"] }}
                    transition={{ repeat: Infinity, duration: 35, ease: "easeInOut" }}
                >
                    {customers
                        .slice(Math.ceil(customers.length / 3), Math.ceil((customers.length * 2) / 3))
                        .map((customer, index) => (
                            <div key={index} className="flex flex-col items-center text-center">
                                <Image
                                    src={customer.logo}
                                    alt={customer.name}
                                    width={150}
                                    height={100}
                                    className="w-auto mx-10 h-14 sm:h-16 md:h-20 transition-transform duration-300 hover:scale-140"
                                />
                                <p className="m-3">{customer.name}</p>
                            </div>
                        ))}
                </motion.div>

                {/* Third row */}
                <motion.div
                    className="flex w-[90vw] gap-6 justify-center mt-4"
                    animate={{ x: ["0%", "25%", "0%", "-25%", "0%"] }}
                    transition={{ repeat: Infinity, duration: 35, ease: "easeInOut" }}
                >
                    {customers.slice(Math.ceil((customers.length * 2) / 3)).map((customer, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <Image
                                src={customer.logo}
                                alt={customer.name}
                                width={150}
                                height={100}
                                className="w-auto mx-10 h-14 sm:h-16 md:h-20 transition-transform duration-300 hover:scale-140"
                            />
                            <p className="m-3">{customer.name}</p>
                        </div>
                    ))}
                </motion.div>

            </div>;


            {/* Working hours */}

            <div className='w-full mx-auto bg-gray-100 '>
                <div className="max-w-6xl mx-auto p-8 bg-gray-100  rounded-3xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="text-2xl sm:text-3xl   text-center  font-bold text-center mb-8 text-[#0b58a5] pt-3 pb-1 sm:pt-8 sm:pb-6"
                    >
                        Working Hours
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {branches.map((branch, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="border p-6 rounded-2xl shadow-md border-[#0b58a5] transition-transform transform hover:scale-105 hover:shadow-xl"
                            >
                                <h3 className=" text-xl sm:text-2xl font-semibold text-[#0b58a5] mb-4">{branch.name}</h3>
                                <div className="mt-2 space-y-2">
                                    {branch.hours.map((hour, idx) => (
                                        <p key={idx} className="text-black text-md">
                                            <strong>{hour.day}:</strong> {hour.time}
                                        </p>
                                    ))}
                                </div>

                                <div className="mt-6  text-md">
                                    <h4 className="font-semibold text-[#0b58a5]">Contact Us</h4>
                                    {branch.contact.phone && (
                                        <p className="text-black"><strong>Mobile:</strong> {branch.contact.phone.join(" / ")}</p>
                                    )}
                                    {branch.contact.email && (
                                        <p className="text-black"><strong>Email:</strong> {branch.contact.email.join(", ")}</p>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>


                </div>
            </div>

        </div>
    )
}

export default Patients