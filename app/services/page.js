"use client";

import Navbar from "@/app/componets/navbar/page"
import Image from 'next/image';

import { motion, useAnimation, useInView } from "framer-motion";


const Services = () => {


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
        {
            title: "Eye Health Training",
            description: "Educating communities and professionals on eye care, prevention, and early detection of eye diseases.",
            image: "/website/training_2.jpg",
            link: "#",
        },
        {
            title: "Laser Treatment",
            description: "Advanced laser technology for treating various eye conditions, including glaucoma and retinal disorders.",
            image: "/website/laser.jpeg",
            link: "#",
        },
        {
            title: "Vitreo Retinal Surgery/Treatment",
            description: "Specialized surgical and medical care for retinal diseases, ensuring the best possible visual outcomes.",
            image: "/website/vitreo_service.JPG",
            link: "#",
        },
    ];



    return (
        <div >
            <div className=" h-[60vh] font-sans">
                {/* Background Image */}
                <div className="absolute inset-0 h-full w-full">
                    <Image
                        src="/hero/serve.JPG"
                        alt="Serve"
                        width={1920}
                        height={1080}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_90%]"
                    />

                    {/* Gradient Overlay */}
                    <div
                        className="absolute inset-0 z-0"
                        style={{
                            background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0) 40%)',
                        }}
                    />
                </div>
                <div className='h-full' >
                    {/* Navbar */}
                    <Navbar />

                    <div className="relative  h-full flex items-center justify-start md:px-30">
                        {/* Centered Content */}
                        <div className="z-10 text-left text-white px-4">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Services</h1> {/* Added text shadow */}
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


                {/* Services */}

                <div className="py-5 px-6 w-full sm:max-w-[75%] mx-auto h-auto bg-blue-100">
                    <div className=" grid grid-cols-1 md:grid-cols-3 md:gap-10  gap-5">
                        {services.map((service, index) => (
                            <motion.div
                                initial={{ opacity: 0, x: 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.2 }}
                                transition={{ duration: 0.7, delay: index * 0.1 }}
                                key={index} className="bg-white shadow-2xl rounded-2xl ">
                                <div className="p-3 pb-0 ">
                                    <Image src={service.image} alt={service.title} width={600}
                                        height={600} className="w-full h-48 object-cover rounded-lg mb-4" />
                                </div>

                                <div className="pb-5 px-5">
                                    <h3 className="sm:text-xl text-lg font-semibold text-[#0b58a5] mb-2 ">{service.title}</h3>
                                    <p className="text-black text-md leading-relaxed">{service.description}</p>
                                </div>

                            </motion.div>
                        ))}
                    </div>
                </div>


                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.7, }}
                    className=" max-w-[75%] mx-auto rounded-2xl flex flex-col md:flex-row gap-0 sm:gap-6 bg-white">
                    {/* Left Image */}
                    <div className="w-full md:w-1/3 flex justify-center p-3">
                        <Image
                            src="/website/lab_service.JPG" // Replace this with your image
                            alt="Medical Tests"
                            width={600}
                            height={600}
                            className="rounded-xl shadow-lg w-full max-w-xs object-cover"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="w-full md:w-2/3 space-y-6  p-6">
                        {/* General Tests */}

                        <h2 className="text-2xl font-bold mb-4 text-[#0b58a5]">Laboratoty Test Services</h2>
                        <div>
                            <h2 className="text-xl font-bold mb-4 text-[#0b58a5]">General Tests</h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-disc list-inside text-black">
                                <li>Malaria Test</li>
                                <li>Full Blood Count (FBC)</li>
                                <li>Random Blood Sugar (RBS)</li>
                                <li>Urinalysis</li>
                                <li>Stool Analysis</li>
                                <li>Syphilis Test</li>
                                <li>HIV Test</li>
                                <li>Arthritis Test</li>
                                <li>Blood Grouping</li>
                                <li>Gram Staining (Identification)</li>
                                <li>ESR (Erythrocyte Sedimentation Rate)</li>
                                <li>Typhoid Test</li>
                                <li>Ulcer Test</li>
                                <li>TB LAM Test</li>
                                <li>Hemoglobin Level</li>
                                <li>Tonsil Swab / Culture</li>
                                <li>Brucella Test</li>
                                <li>Pregnancy Test</li>
                                <li>Rhesus Factor (Rh Typing)</li>
                            </ul>
                        </div>

                        {/* Special Tests */}
                        <div>
                            <h2 className="text-xl font-bold mb-4 text-[#ab3c3c]">Special Tests</h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-disc list-inside text-black">
                                <li>Thyroid Function Test (TFT)</li>
                                <li>CRP (C-Reactive Protein)</li>
                                <li>HbA1c (3-Month Diabetic Control)</li>
                                <li>PSA (Prostate-Specific Antigen)</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="max-w-[80%] mx-auto mt-15 bg-white rounded-3xl shadow-lg overflow-hidden"
            >
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Left Side - Content */}
                    <div className="flex flex-col justify-center p-8 bg-[#0b58a5]">
                        <h2 className="text-3xl font-bold text-white mb-4">Pharmacy Services</h2>
                        <p className="text-white mb-6 leading-relaxed">
                            At Sabatia Eye Hospital, our pharmacy provides a wide range of specialized
                            <span className="font-semibold"> eye medications</span> to support the treatment and
                            management of common eye conditions. Our pharmacists work with the clinical team to
                            ensure every patient gets the right care.
                        </p>

                        {/* Feature Boxes */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white shadow-md rounded-xl p-4">
                                <h3 className="font-bold text-[#0b58a5]">Wide Range</h3>
                                <p className="text-sm text-black">Artificial tears, glaucoma drugs, antibiotics & more.</p>
                            </div>
                            <div className="bg-white shadow-md rounded-xl p-4">
                                <h3 className="font-semibold text-[#0b58a5]">Over-the-Counter</h3>
                                <p className="text-sm text-black">Medications for minor eye issues without prescription.</p>
                            </div>
                            <div className="bg-white shadow-md rounded-xl p-4">
                                <h3 className="font-semibold text-[#0b58a5]">Expert Guidance</h3>
                                <p className="text-sm text-black">Safe use advice from licensed pharmacists.</p>
                            </div>
                            <div className="bg-white shadow-md rounded-xl p-4">
                                <h3 className="font-semibold text-[#0b58a5]">Accessible</h3>
                                <p className="text-sm text-black">Available in Vihiga, Kisumu & Eldoret branches.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Image */}
                    <div className="h-full">
                        <Image
                            src="/website/pharmacy.jpg"
                            alt="Pharmacy Services"
                            width={700}
                            height={700}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>
            </motion.div>



            {/* Outreach Program */}

            <div className="bg-white h-auto p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}

                    className="w-full sm:max-w-[90%] m-auto  bg-white rounded-lg sm:p-8">
                    <h2 className=" text-2xl sm:text-3xl   text-center  font-bold text-blue-900 mb-6 text-center">Outreach Program</h2>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-10 lg:gap-16 items-center ">

                        <motion.div

                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.3, delay: 0.3 }}

                        >
                            <Image
                                src="/website/camp_involved.JPG"
                                alt="Seh_pic"
                                width={600}
                                height={600}
                                className="rounded-xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-xl mx-auto"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.9, delay: 0.5 }}
                            viewport={{ once: false, amount: 0.2 }}
                            className='mt-3 sm:mt-6 md:mt-0  text-black text-md  leading-relaxed w-full'
                        >
                            <p className="text-black mb-4 leading-relaxed">
                                <span className="font-semibold">Sabatia Eye Hospital</span>, through the support of its partners, <span className="font-semibold">is continuously extending</span> its services to patients in marginalized areas through an <span className="font-semibold">elaborate outreach program</span>.
                            </p>
                            <p className="text-black mb-4 leading-relaxed">
                                Our reach <span className="font-semibold">is extending across 17 counties</span>, including the <span className="font-semibold">North Rift, Western Kenya, and the Lake Basin</span>. Through strategic partnerships and diverse collaborative arrangements, we <span className="font-semibold">are conducting extensive outreach campaigns</span> to provide essential eye care services. On average, the hospital <span className="font-semibold">is targeting 20 outreaches annually</span>; however, this <span className="font-semibold">is dependent on the availability of funding</span>.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Services