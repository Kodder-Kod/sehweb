"use client";

import Navbar from "@/app/componets/navbar/page";
import React, { useState } from "react";
import { TbXboxX } from "react-icons/tb";
import { TiTick } from "react-icons/ti";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { ref, push } from "firebase/database";
import { db } from "../../config";



const branches = {
    Base: {
        name: 'Sabatia Eye Hospital - Base Hospital',
        address: '6 km from Chavakali Market, Opp. Sabatia Deputy County Commissioners Office',
        hours: 'Mon - Fri: 8:00 AM - 4:30 PM | Weekends: 8:00 AM - 2:00 PM | Public Holidays : 8:00 AM - 2:00 PM',
        email: 'info@sabatiaeyehospital.org',
        phone: '+254723721316 ',
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8092927091684!2d34.784896975825156!3d0.12188439987692029!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17800d5bacfe250b%3A0xf90eaaa770b1f022!2sSabatia%20Eye%20Hospital!5e0!3m2!1sen!2ske!4v1746187186962!5m2!1sen!2ske',

    },

    Kisumu: {
        name: 'Sabatia Eye Hospital - Kisumu Clinic',
        address: 'Milimani, Lodwar Road, next to Nightingale Hospital',
        hours: 'Mon - Fri: 8:00 AM - 4:30 PM | Weekends: 8:00 AM - 2:00 PM | Public Holidays : Closed ',
        email: 'sabatia.kisumu@sabatiaeyehospital.org',
        phone: '+254776169926',
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8113914207015!2d34.75400047582506!3d-0.1067809998921644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182aa50d1ec1723d%3A0x8dc3815907684564!2sSabatia%20Eye%20Hospital%20Kisumu%20Clinic!5e0!3m2!1sen!2ske!4v1746187090567!5m2!1sen!2ske'
    },

    Eldoret: {
        name: 'Sabatia Eye Hospital - Eldoret Clinic',
        address: 'Sagaas Center, 4th Floor (Opp. the Regional Blood Transfusion Centre, next to AIC Fellowship)',
        hours: 'Mon - Fri: 8:00 AM - 4:30 PM | Weekends: 8:00 AM - 2:00 PM | Public Holidays : Closed',
        email: 'eldoret@sabatiaeyehospital.org',
        phone: '+254707650804',
        mapUrl:
            'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.657870467574!2d35.27383414407926!3d0.5138450981473305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x178101000448c093%3A0xbdcaf1003fddd9f6!2sSabatia%20Eye%20Hospital%20Eldoret%20Clinic!5e0!3m2!1sen!2ske!4v1768469855783!5m2!1sen!2ske" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade'
    },

};



const Contact = () => {


    const [activeTab, setActiveTab] = useState("Enquiry");
    const [activeBranch, setActiveBranch] = useState('Base');
    const branch = branches[activeBranch];

    const [addContactModalsuccess, setAddContactsuccess] = useState(false);
    const [addContactModalFail, setAddContactFail] = useState(false);



    const addContactsuccessFun = () => {
        setAddContactsuccess(true);
        setTimeout(() => setAddContactsuccess(false), 2000);
    };

    const addContactFailFun = () => {
        setAddContactFail(true);
        setTimeout(() => setAddContactFail(false), 2000);
    };


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        hospital: "",
        department: "",
        remark: "" // this will hold the main message / description
    });



    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value || "",  // Ensures empty value is handled
        }));
    };

    const handleSubmit = async () => {
        try{

            // Reference to "contactUs" collection
            const contactRef = ref(db, "contactUs");

            await push(contactRef, {
                name: formData.name || "",
                email: formData.email || "",
                mobile: formData.mobile || "",
                hospital: formData.hospital,
                department: formData.department,
                remark: formData.remark,
                createdAt: new Date().toISOString()
            });

            // Success callback
            addContactsuccessFun();

            // Reset form
            setFormData({
                name: "",
                email: "",
                mobile: "",
                hospital: "",
                department: "",
                remark: ""
            });

        } catch (error) {
            console.error("Firebase submit error:", error);
            addContactFailFun();
        }
    };



    return (
        <div>
            <div className=" h-[60vh] font-sans ">
                {/* Background Image */}
                <div className="absolute inset-0 h-[65%] w-full">
                    <img
                        src="/hero/contact.jpg"
                        alt="contact"
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_30%]"
                    />
                </div>

                <div className='h-full'>
                    {/* Navbar */}
                    <Navbar />

                    <div className="relative h-full flex items-center justify-start md:px-30">
                        {/* Centered Content */}
                        <div className="z-10 text-left text-white px-4">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Contact Us</h1> {/* Added text shadow */}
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


                <div className="relative pt-5 sm:pb-30 pb-10">
                    {/* Blue Area */}
                    <div
                        className="
    bg-[#0b58a5] shadow-lg rounded-3xl sm:p-10 p-3 sm:h-[70vh] h-[60vh]
    w-11/12 sm:w-10/12 md:w-9/12 lg:max-w-6xl 
    mx-auto relative block
  "
                    >
                        {/* Wording */}
                        <div className="absolute top-1/4 left-10 text-white max-w-xs">
                            <h1 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
                                Get in Touch
                            </h1>
                            <p className="text-md mt-2 text-white leading-relaxed">
                                We’re here to help! Contact Sabatia Eye Hospital with any questions, enquiries, compliments, or complaints — we’ll get back to you shortly. Our team is always ready to assist you with care and professionalism.
                            </p>

                            {/* Social Media Icons */}
                            <div className="flex space-x-5 mt-5">

                                <a
                                    href="https://wa.me/254723721316"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaWhatsapp className="w-6 h-6 text-white hover:text-green-300 transition" />
                                </a>
                                <a
                                    href="https://www.facebook.com/sabatiaeyehospital"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaFacebookF className="w-6 h-6 text-white hover:text-blue-400 transition" />
                                </a>

                                <a
                                    href="https://x.com/SabatiaEye"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaXTwitter className="w-6 h-6 text-white hover:text-black transition" />
                                </a>

                                <a
                                    href="https://www.instagram.com/sabatiaeyehospital/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaInstagram className="w-6 h-6 text-white hover:text-pink-400 transition" />
                                </a>

                                <a
                                    href="https://www.linkedin.com/company/sabatia-eye-hospital/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaLinkedinIn className="w-6 h-6 text-white hover:text-blue-300 transition" />
                                </a>

                                <a
                                    href="https://www.youtube.com/@sabatiaeyehospital8524"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaYoutube className="w-6 h-6 text-white hover:text-red-500 transition" />
                                </a>


                            </div>

                        </div>
                    </div>

                    <div className="
                            relative 
                            lg:absolute lg:top-1/3 lg:left-2/3 
                            lg:-translate-x-1/2 lg:-translate-y-1/4 
                            bg-white shadow-lg rounded-3xl p-12 max-w-3xl w-full 
                            mx-auto 
                            ">
                        <p className="text-black text-md mb-6">
                            Stay informed — reach out with any concerns or feedback.
                        </p>

                        {/* Form */}
                        <div className="grid grid-cols-1 md:grid-cols-2 sm:gap-6 gap-3 text-md">
                            {/* Name */}
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter Name (Optional)"
                                value={formData.name}
                                onChange={handleChange}
                                className="border p-4 rounded-xl w-full text-md"
                            />

                            {/* Email */}
                            <input
                                type="email"
                                name="email"
                                placeholder="Email (Optional)"
                                value={formData.email}
                                onChange={handleChange}
                                className="border p-4 rounded-xl w-full text-md"
                            />

                            {/* Mobile */}
                            <div className="flex items-center border p-4 rounded-xl w-full text-md">
                                <span className="mr-3">🇰🇪 +254</span>
                                <input
                                    type="text"
                                    name="mobile"
                                    placeholder="Enter Mobile No. (Optional)"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    className="flex-1 outline-none rounded-xl"
                                />
                            </div>



                            {/* Hospital Selection */}
                            <select
                                name="hospital"
                                value={formData.hospital}
                                onChange={handleChange}
                                required
                                className="border p-4 rounded-xl w-full text-md"
                            >
                                <option value="">Select Hospital / Clinic</option>
                                <option value="Base_hosi">Base Hospital (Sabatia)</option>
                                <option value="ksm_clinic">Kisumu Clinic</option>
                                <option value="eld_clinic">Eldoret Clinic</option>
                            </select>

                            {/* Department */}
                            <input
                                type="text"
                                name="department"
                                placeholder="Area of Concern (Department)"
                                value={formData.department}
                                onChange={handleChange}
                                required
                                className="border p-4 rounded-xl w-full text-md"
                            />


                        </div>


                        {/* Remark */}
                        <textarea
                            name="remark"
                            placeholder="Type your message here..."
                            value={formData.remark}
                            onChange={handleChange}
                            required
                            rows={3}
                            className="border p-4  rounded-xl w-full mt-6 text-md"
                        />

                        {/* Submit Button */}
                        <button
                            className="bg-[#0b58a5] text-white px-5 py-3 mt-6  rounded-xl text-md sm:w-1/4 w-1/2"
                            onClick={handleSubmit}
                        >
                            Submit
                        </button>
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


            {/* Auto-Close Modals */}
            {addContactModalsuccess && (
                <div className="fixed inset-0 flex items-center justify-center "
                    style={{
                        background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8) 100%)',
                    }}>
                    <div className=" p-6 rounded-xl bg-white shadow-lg">
                        <div className='flex justify-center'>

                            <TiTick className='text-green-600 text-4xl  ' />
                            <h2 className="text-lg font-bold mb-4">Success</h2>
                        </div>
                        <p>Your message was received by Sabatia Eye Hospital</p>
                    </div>
                </div>
            )}

            {addContactModalFail && (
                <div className="fixed inset-0 flex items-center justify-center "
                    style={{
                        background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8) 100%)',
                    }}>
                    <div className=" p-6 rounded-xl  bg-white shadow-lg ">
                        <div className='flex justify-center'>
                            <TbXboxX className='text-red-600 text-3xl   ' />
                            <h2 className="text-lg font-bold mb-4 mx-1">Failed</h2>
                        </div>
                        <p>An error occured .Try Again</p>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Contact;
