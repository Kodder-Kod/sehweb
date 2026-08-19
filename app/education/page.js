'use client';


import Navbar from "@/app/componets/navbar/page"
import Image from 'next/image';
import { motion } from "framer-motion";
import Link from "next/link";

const Education = () => {

    return (
        <div>
            <div className=" h-[65vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-[65%] w-full">
                    <Image
                        src="/website/students_00.JPG" 
                        alt="Students"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_40%]"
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
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Education & Training</h1> {/* Added text shadow */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bachelor of Science in Comprehensive Ophthalmology And Cataract Surgery*/}

            <div className="bg-gray-100  h-auto p-6">
                <div className="w-full sm:max-w-[90%] m-auto  bg-gray-100  rounded-lg sm:p-8">
                    <h2 className="text-2xl sm:text-3xl   text-center  font-bold text-blue-900 mb-10 text-center">B.Sc. Comprehensive Ophthalmology and Cataract Surgery (B.Sc. COCS)</h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-16 items-center ">

                        <div >
                            <Image
                                src="/website/students_JKUAT.JPG"
                                alt="Seh_pic"
                                width={600}
                                height={600}
                                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-xl mx-auto"
                            />
                        </div>
                        <div
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md item-center  leading-relaxed w-full'
                        >
                            <p className="text-black mb-4 leading-relaxed ">
                                Sabatia Eye Hospital has embraced training of Human Resource for Eye Health as one of its Strategic Directions. The hospital partners with
                                <span> </span>
                                <span className="font-semibold">
                                    <a
                                        href="https://www.jkuat.ac.ke/school/medicine/?page_id=17318"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-800 underline hover:no-underline transition"
                                    >
                                        Jomo Kenyatta University of Agriculture and Technology
                                    </a>

                                </span>
                                <span> </span>
                                to provide a <span className="font-semibold">Bachelor of Science degree in Clinical Medicine (Comprehensive Ophthalmology and Cataract Surgery)</span>.
                            </p>
                            <p className="text-black mb-4 leading-relaxed ">
                                This is an in-service training targeting clinical officers and cataract surgeons. The intake has been impressive, with the first group now in their third year, trimester two.
                            </p>
                            <p className="text-black leading-relaxed ">
                                This cadre of trainees will further contribute towards addressing the <span className="font-semibold">Human Resource for Eye Health Challenge</span> in the region, besides improving the quality of clinical care for eye patients.
                            </p>

                        </div>
                    </div>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="grid md:grid-cols-1 gap-5 items-center mt-2 max-w-2xl bg-[#0b58a5] mx-auto rounded-2xl p-6 sm:p-10 "
                >
                    <div>
                        <p className="text-white sm:text-2xl text-xl font-bold mb-4">Qualification</p>
                        <ul className="list-disc pl-5 space-y-2 ">
                            <li className="text-gray-100 sm:text-md text-md ">Diploma in Clinical Medicine / HND in Clinical Medicine (Cataract Surgery).</li>
                            <li className="text-gray-100 sm:text-md text-md">Must be a registered member of the Clinical Officers Council of Kenya (COC).</li>
                        </ul>
                    </div>
                </motion.div>


            </div>


            <div className="relative w-full h-auto bg-blue-100 py-8">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[
                        // Enhanced Top-left corner (Fading to South-East)
                        { top: 0, left: 0, count: 16, scaleDir: 1, opacityDir: 1 },
                        // Top-right corner (Fading to South-West)
                        { top: 0, right: 0, count: 16, scaleDir: -1, opacityDir: 1 },
                        // Bottom-left corner (Fading to North-East)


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

                {/* OSUC */}

                <div className=" h-auto p-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.5 }}

                        className="w-full sm:max-w-[90%] m-auto  rounded-lg sm:p-8">
                        <h2 className="text-2xl sm:text-3xl   text-center  font-bold text-blue-900 mb-6">Ophthalmic Skills Upgrading Course (OSUC)</h2>
                        <div className="grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-16 items-center ">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.6 }}
                                className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                            >
                                <p className="text-black mb-4 leading-relaxed ">
                                    An <span className="font-semibold">ophthalmic skill upgrading training</span> is one strategy the hospital utilizes to reduce the shortage of eye care workers in the country. The uptake of the training has been impressive over the years, as it has not only helped to reduce the gap in human resources but also improved the <span className="font-semibold">quality and accessibility</span> of eye care services in Kenya and other Eastern African countries through prompt and appropriate referrals.
                                </p>
                                <p className="text-black mb-4 leading-relaxed">
                                    The course has attracted trainees from <span className="font-semibold">Eastern Africa</span>,
                                    with the hospital training a total of <span className="font-semibold">700 healthcare workers</span>
                                    in ophthalmic skills. The training is designed to ensure that trainees receive
                                    <span className="font-semibold"> adequate practical exposure</span> while at the hospital.
                                </p>

                                <p className="text-black leading-relaxed ">
                                    Upon completion, they receive <span className="font-semibold">basic equipment and support visits</span> from the Ministry of Health and Sabatia for onsite assistance. Our trainees have been performing exceptionally well in managing eye conditions across the country, especially in <span className="font-semibold">arid and marginalized areas</span>, where they have been incorporated into various eye health programs. This is evident from the number of <span className="font-semibold">treated and referred patients</span> submitted by our trainees.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.5, delay: 0.2 }}>
                                <Image
                                    src="/website/students_osuc.JPG"
                                    alt="Seh_pic"
                                    width={600}
                                    height={600}
                                    className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-xl mx-auto"

                                />
                            </motion.div>

                        </div>
                    </motion.div>



                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-auto flex items-center justify-center p-3"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="max-w-5xl bg-[#0b58a5] shadow-xl rounded-xl p-8 flex flex-col md:flex-row gap-8"
                        >

                            {/* Left Section */}
                            <div className="w-full md:w-1/3">
                                <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-4">Areas of Specialization</h2>
                                <ul className="text-white sm:space-y-2 space-y-0 list-disc list-inside text-md">
                                    <li>Refractions and Low Vision</li>
                                    <li>Optical Technicians</li>
                                    <li>Theatre Assistants</li>
                                    <li>OSUC General</li>
                                </ul>
                            </div>

                            <div className="h-auto w-1 bg-gray-300 mx-4 md:mx-8 hidden sm:block"></div>

                            {/* Right Section (Divided into 2) */}
                            <div className="w-full md:w-2/3 flex flex-col">

                                {/* Top Right Section */}
                                <div className="flex flex-col md:flex-row justify-between items-start">
                                    <div className="flex-1">
                                        <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-4">Minimum Qualification</h2>
                                        <ul className="text-white list-disc pl-5">
                                            <li>Diploma in Nursing</li>
                                            <li>Diploma in Clinical Medicine</li>
                                            <li>Comparable medical qualification</li>
                                        </ul>
                                    </div>

                                    <div className="h-16 w-1 bg-gray-300 mx-4 md:mx-8 hidden sm:block"></div>

                                    <div className="flex-1 mt-7 sm:mt-0">
                                        <h2 className="text-xl sm:text-2xl font-bold text-white mb:1 sm:mb-4">Course Duration</h2>
                                        <div className="text-white">
                                            <ul className="list-disc pl-5">
                                                <li>12 Weeks (3 Months)</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Right Section */}
                                <div className="sm:mt-8 pt-4 sm:border-t sm:border-gray-300">
                                    <div className="flex flex-col md:flex-row justify-between items-start">
                                        <div className="flex-1 mt-4 sm:mt-0">
                                            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-4">Intakes</h2>
                                            <div className="text-white">
                                                <ul className="list-disc pl-5">
                                                    <li>February</li>
                                                    <li>May</li>
                                                    <li>August</li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="h-16 w-1 bg-gray-300 mx-4 md:mx-8 hidden sm:block"></div>

                                        <div className="flex-1 mt-7 sm:mt-0">
                                            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-4">Application</h2>

                                            {/* Apply Button First */}
                                            <div className="mb-3">
                                                <Link href="/osuc">
                                                    <button
                                                        type="button"
                                                        className="bg-gray-100  text-[#0b58a5] font-semibold px-5 py-2 rounded-lg shadow-md hover:bg-gray-100 hover:scale-105 transition-transform"
                                                    >
                                                        Application Form
                                                    </button>
                                                </Link>
                                            </div>


                                            {/* OR Separator */}
                                            <div className="flex items-center my-3">
                                                <div className="flex-grow border-t border-gray-400"></div>
                                                <span className="mx-2 text-gray-200 text-sm">OR</span>
                                                <div className="flex-grow border-t border-gray-400"></div>
                                            </div>

                                            {/* Email Option */}
                                            <p className="text-white">
                                                Send your application to <br />
                                                <a
                                                    href="mailto:training@sabatiaeyehospital.org"
                                                    className="text-white font-medium underline hover:text-blue-300 transition"
                                                >
                                                    training@sabatiaeyehospital.org
                                                </a>
                                            </p>
                                        </div>



                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    </motion.div>

                </div>


            </div>


            {/* Other trainings */}

            <div className="bg-gray-100  h-auto p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.5 }}

                    className="w-full sm:max-w-[90%] m-auto  bg-gray-100  rounded-lg sm:p-8">
                    <h2 className="text-2xl sm:text-3xl   text-center  font-bold text-blue-900 mb-6">Other Trainings</h2>
                    <div className="grid md:grid-cols-2  gap-5 md:gap-10 lg:gap-16 items-center ">

                        {/* Image Container */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6 }}
                            className="relative  ">
                            {/* Main Image */}
                            < div className='right-20 hidden sm:block ' >
                                <Image
                                    src="/website/students_others_3.JPG" // Replace with your main image path
                                    alt="Doctor smiling"
                                    width={400}
                                    height={400}
                                    className="rounded-lg shadow-lg w-[70%] ml-30 mb-20 "
                                />
                            </div>

                            {/* Smaller Image Overlay */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="sm:absolute -bottom-6 bg-gray-100  p-1 rounded-lg shadow-lg"
                            >
                                <Image
                                    src="/website/students_others.JPG" // Replace with your second image path
                                    alt="Doctor with patient"
                                    width={300}
                                    height={300}
                                    className="rounded-lg "
                                />
                            </motion.div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6 }}
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                        >
                            <p className="text-black mb-4">
                                Sabatia Eye hospital also works with other training institutions in the Country to provide practical trainings for both Middle and high cadre eye care trainings
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-black">
                                <li>
                                    <span className="font-bold">Registrars:</span> The hospital, in collaboration with the University of Nairobi, trains registrars during their elective term period.
                                </li>
                                <li>
                                    <span className="font-bold">Optometrists:</span> Sabatia Eye Hospital, in collaboration with Masinde Muliro University of Science and Technology (MMUST), trains optometrists during their electives.
                                </li>
                                <li>
                                    <span className="font-bold">Cataract Surgeons, Low Vision Therapists, Optometrists, and Ophthalmic Nurses:</span> Sabatia Eye Hospital provides practical training for ophthalmic healthcare students from the Kenya Medical Training Institute during their elective term.
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

        </div>
    )
}

export default Education