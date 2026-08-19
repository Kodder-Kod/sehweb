"use client";

import { useState } from "react";
import Image from 'next/image';
import { TbXboxX } from "react-icons/tb";
import { TiTick } from "react-icons/ti";
import { ref, set, update, get } from "firebase/database";
import { db } from "../../config"; // your Firebase config




const Appointment = () => {

    const [addBookModalsuccess, setAddBooksuccess] = useState(false);
    const [addBookModalFail, setAddBookFail] = useState(false);

    const [addCancelModalsuccess, setAddCancelsuccess] = useState(false);
    const [addCancelModalFail, setAddCancelFail] = useState(false);

    const [addCheckModalFail, setAddCheckFail] = useState(false);

    const [addReModalsuccess, setAddResuccess] = useState(false);
    const [addReModalFail, setAddReFail] = useState(false);

    const addBooksuccessFun = () => {
        setAddBooksuccess(true);
        setTimeout(() => setAddBooksuccess(false), 3000);
    };

    const addBookFailFun = () => {
        setAddBookFail(true);
        setTimeout(() => setAddBookFail(false), 2000);
    };

    const addCancelsuccessFun = () => {
        setAddCancelsuccess(true);
        setTimeout(() => setAddCancelsuccess(false), 2000);
    };

    const addCancelFailFun = () => {
        setAddCancelFail(true);
        setTimeout(() => setAddCancelFail(false), 2000);
    };

    const addCheckFailFun = () => {
        setAddCheckFail(true);
        setTimeout(() => setAddCheckFail(false), 2000);
    };

    const addResuccessFun = () => {
        setAddResuccess(true);
        setTimeout(() => setAddResuccess(false), 2000);
    };

    const addReFailFun = () => {
        setAddReFail(true);
        setTimeout(() => setAddReFail(false), 2000);
    };


    const [result, setAppointmentResult] = useState(null);


    const [activeTab, setActiveTab] = useState("Booking");
    const [formData, setFormData] = useState({
        fullName: "",
        phoneNumber: "",
        appointmentMethod: "",
        service: "",
        preferredDate: "",
        preferredTime: "",
        hospital: "",
        referenceNumber: "",
        newDate: "",
        rescheduleTime: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    const generateReferenceNumber = () => {
        const chars = "34679ACDEFHJKMNPQRTUVWXY"; // safe characters only
        let code = "";

        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        return `SEH-${code}`;
    };


    const handleBookingSubmit = async (e) => {
        e.preventDefault();

        try {
            const referenceNumber = generateReferenceNumber();
            const appointmentRef = ref(db, `appointments/${referenceNumber}`);

            await set(appointmentRef, {
                referenceNumber,
                fullName: formData.fullName || "",
                phoneNumber: formData.phoneNumber || "",
                hospital: formData.hospital || "",
                appointmentMethod: formData.appointmentMethod || "",
                service: formData.service || "",
                preferredDate: formData.preferredDate || "",
                preferredTime: formData.preferredTime || "",
                status: "active",
                createdAt: new Date().toISOString(),
            });

            addBooksuccessFun();

            setAppointmentResult({ referenceNumber });

            // Reset form
            setFormData({
                ...formData,
                fullName: "",
                phoneNumber: "",
                appointmentMethod: "",
                service: "",
                preferredDate: "",
                preferredTime: "",
                hospital: "",
            });

        } catch (error) {
            console.error("Booking error:", error);
            addBookFailFun();
        }
    };

    const handleRescheduleSubmit = async (e) => {
        e.preventDefault();

        try {
            const appointmentRef = ref(db, `appointments/${formData.referenceNumber}`);

            await update(appointmentRef, {
                preferredDate: formData.newDate,
                preferredTime: formData.rescheduleTime,
                status: "rescheduled",
                updatedAt: new Date().toISOString(),
            });

            addResuccessFun();

            // Reset form
            setFormData({
                ...formData,
                referenceNumber: "",
                newDate: "",
                rescheduleTime: "",
            });

        } catch (error) {
            console.error("Reschedule error:", error);
            addReFailFun();
        }
    };

    const handleCheckSubmit = async (e) => {
        e.preventDefault();

        try {
            const appointmentRef = ref(db, `appointments/${formData.referenceNumber}`);
            const snapshot = await get(appointmentRef);

            if (snapshot.exists()) {
                setAppointmentResult(snapshot.val());
            } else {
                setAppointmentResult(null);
                addCheckFailFun();
            }
        } catch (error) {
            console.error("Check appointment error:", error);
            setAppointmentResult(null);
            addCheckFailFun();
        }
    };

    const handleCancelSubmit = async (e) => {
        e.preventDefault();

        try {
            const appointmentRef = ref(db, `appointments/${formData.referenceNumber}`);

            await update(appointmentRef, {
                status: "cancelled",
                updatedAt: new Date().toISOString(),
            });

            addCancelsuccessFun();

            setFormData({
                ...formData,
                referenceNumber: "",
            });

        } catch (error) {
            console.error("Cancel appointment error:", error);
            addCancelFailFun();
        }
    };




    const isWeekendOrHoliday = (date) => {
        const day = new Date(date).getDay();
        return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-blue-100 text-black">
            <div className="bg-white p-6 my-2 rounded-2xl shadow-2xl w-full sm:w-11/12 md:w-9/12 lg:w-2xl xl:w-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl sm:text-3xl   text-center  md:text-4xl font-bold leading-relaxed">Sabatia Eye Hospital Booking Appointment Form</h1>
                    <Image
                        src="/seh_logo.png"
                        alt="Hospital Logo"
                        width={180}
                        height={120}
                        className="w-50 h-30"
                    />
                </div>

                <div className="p-6 max-w-full mx-auto bg-white shadow-xl rounded-2xl">
                    <div className="flex flex-wrap justify-center gap-4 mb-6">
                        {["Booking", "Reschedule", "Check", "Cancel"].map((tab) => (
                            <button
                                key={tab}
                                className={`border-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ease-in-out transform hover:scale-105 
                ${activeTab === tab
                                        ? "bg-[#0b58a5] text-white shadow-lg scale-110"
                                        : "text-[#0b58a5] border-[#0b58a5] hover:bg-[#0b58a5] hover:text-white"}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>


                    {activeTab === "Booking" && (
                        <form className="space-y-4" onSubmit={handleBookingSubmit}>

                            {/* Service Schedule Notice */}
                            <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
                                <h2 className="text-lg font-bold text-[#0b58a5] mb-2 flex items-center gap-2">
                                    🕒 Service Availability Notice
                                </h2>

                                <ul className="text-sm text-gray-700 space-y-1">
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Mondays:</span> Glaucoma Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Tuesdays:</span> Paediatrics / Children Eye Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Wednesdays:</span> Vitreo-Retinal (VR) Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Other Services:</span> Available on any weekday
                                    </li>
                                </ul>

                                <p className="mt-2 text-xs text-gray-600 italic">
                                    Please select a preferred date that matches the chosen service.
                                </p>
                            </div>


                            <label className="block font-medium">Full Name:</label>
                            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required />

                            <label className="block font-medium">Phone Number:</label>
                            <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required />

                            <label className="block font-medium">Choose Hospital:</label>
                            <select name="hospital" value={formData.hospital} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
                                <option value="" disabled>Choose hospital/clinic</option>
                                <option value="Base Hospital">Base Hospital</option>
                                <option value="Kisumu Clinic">Kisumu Clinic</option>
                                <option value="Eldoret Clinic">Eldoret Clinic</option>
                            </select>

                            <label className="block font-medium">Appointment Method:</label>
                            <select name="appointmentMethod" value={formData.appointmentMethod} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
                                <option value="" disabled>Select method</option>
                                <option value="In-Person Visit">In-Person Visit</option>
                                <option value="Virtual Consultation">Virtual Consultation</option>
                            </select>

                            <label className="block font-medium">Service:</label>
                            <select name="service" value={formData.service} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
                                <option value="" disabled>Select service</option>
                                <option value="General Ophthalmology">General Ophthalmology</option>
                                <option value="Paediatric Ophthalmology">Paediatric Ophthalmology</option>
                                <option value="Cataract Surgery">Cataract Surgery</option>
                                <option value="Squint Surgery">Squint Surgery</option>
                                <option value="Low Vision Therapy">Low Vision Therapy</option>
                                <option value="Optical Services">Optical Services</option>
                                <option value="Laser Treatment">Laser Treatment</option>
                                <option value="Vitreo Retinal Surgery">Vitreo Retinal Surgery</option>
                            </select>

                            <label className="block font-medium">Preferred Date:</label>
                            <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required />

                            <label className="block font-medium">Preferred Time:</label>
                            <select name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
                                <option value="" disabled>Select time slot</option>
                                <option value="8:00am - 10:00am">8:00am - 10:00am</option>
                                <option value="11:00am - 1:00pm">11:00am - 1:00pm</option>
                                <option value="2:00pm - 4:00pm">2:00pm - 4:00pm</option>
                            </select>

                            <button type="submit" className="w-1/3 item-center bg-[#0b58a5] text-white py-2 rounded-lg font-semibold mt-2 hover:bg-blue-400 hover:text-black">Book Appointment</button>
                        </form>
                    )}

                    {activeTab === "Reschedule" && (
                        <form className="space-y-4" onSubmit={handleRescheduleSubmit}>
                            {/* Service Schedule Notice */}
                            <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
                                <h2 className="text-lg font-bold text-[#0b58a5] mb-2 flex items-center gap-2">
                                    🕒 Service Availability Notice
                                </h2>

                                <ul className="text-sm text-gray-700 space-y-1">
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Mondays:</span> Glaucoma Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Tuesdays:</span> Paediatrics / Children Eye Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Wednesdays:</span> Vitreo-Retinal (VR) Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Other Services:</span> Available on any weekday
                                    </li>
                                </ul>

                                <p className="mt-2 text-xs text-gray-600 italic">
                                    Please select a preferred date that matches the chosen service.
                                </p>
                            </div>


                            <label className="block font-medium">Reference Number:</label>
                            <input type="text" name="referenceNumber" value={formData.referenceNumber} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required />

                            <label className="block font-medium">New Date:</label>
                            <input type="date" name="newDate" value={formData.newDate} onChange={(e) => !isWeekendOrHoliday(e.target.value) && handleChange(e)} className="w-full p-2 border border-gray-300 rounded-lg" required />

                            <label className="block font-medium">Preferred Time:</label>
                            <select name="rescheduleTime" value={formData.rescheduleTime} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
                                <option value="" disabled>Select time slot</option>
                                <option value="8:00am - 10:00am">8:00am - 10:00am</option>
                                <option value="11:00am - 1:00pm">11:00am - 1:00pm</option>
                                <option value="2:00pm - 4:00pm">2:00pm - 4:00pm</option>
                            </select>

                            <button type="submit" className="w-1/3 mt-2 bg-[#0b58a5] text-white py-2 rounded-lg font-semibold hover:bg-blue-100 hover:text-black">Reschedule</button>
                        </form>
                    )}

                    {activeTab === "Check" && (
                        <form className="space-y-4" onSubmit={handleCheckSubmit}>

                            {/* Service Schedule Notice */}
                            <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
                                <h2 className="text-lg font-bold text-[#0b58a5] mb-2 flex items-center gap-2">
                                    🕒 Service Availability Notice
                                </h2>

                                <ul className="text-sm text-gray-700 space-y-1">
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Mondays:</span> Glaucoma Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Tuesdays:</span> Paediatrics / Children Eye Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Wednesdays:</span> Vitreo-Retinal (VR) Clinic
                                    </li>
                                    <li>
                                        <span className="font-semibold text-[#0b58a5]">Other Services:</span> Available on any weekday
                                    </li>
                                </ul>

                                <p className="mt-2 text-xs text-gray-600 italic">
                                    Please select a preferred date that matches the chosen service.
                                </p>
                            </div>

                            <label className="block font-medium">Reference Number:</label>
                            <input
                                type="text"
                                name="referenceNumber"
                                value={formData.referenceNumber}
                                onChange={handleChange}
                                className="w-full p-2 border border-gray-300 rounded-lg"
                                required
                            />

                            <button
                                type="submit"
                                className="w-1/3 mt-2 bg-[#0b58a5] text-white py-2 rounded-lg font-semibold hover:bg-blue-100 hover:text-black"
                            >
                                Check
                            </button>

                            {result && (
                                <div className="mt-6 p-4 bg-white shadow-md rounded-lg border border-gray-200">
                                    <h2 className="text-lg font-bold text-[#0b58a5] mb-2">Appointment Details</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                        <p><span className="font-bold">Full Name:</span> {result.fullName}</p>
                                        <p><span className="font-bold">Phone:</span> {result.phoneNumber}</p>
                                        <p><span className="font-bold">Method:</span> {result.appointmentMethod}</p>
                                        <p><span className="font-bold">Service:</span> {result.service}</p>
                                        <p><span className="font-bold">Date:</span> {result.preferredDate}</p>
                                        <p><span className="font-bold">Time:</span> {result.preferredTime}</p>
                                        <p><span className="font-bold">Hospital:</span> {result.hospital}</p>
                                        <p>
                                            <span className="font-bold">Status:</span>
                                            <span className={`ml-1 font-semibold ${result.status === "active" ? "text-green-600" : result.status === "rescheduled" ? "text-yellow-600" : "text-gray-600"}`}>
                                                {result.status}
                                            </span>
                                        </p>

                                    </div>
                                </div>
                            )}
                        </form>
                    )}


                    {activeTab === "Cancel" && (
                        <form className="space-y-4" onSubmit={handleCancelSubmit}>

                            <label className="block font-medium">Reference Number:</label>
                            <input type="text" name="referenceNumber" value={formData.referenceNumber} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required />

                            <button type="submit" className="w-1/3 mt-2 bg-[#0b58a5] text-white py-2 rounded-lg font-semibold hover:bg-red-700">Cancel</button>
                        </form>
                    )}
                </div>
            </div>


            {/* Auto-Close Modals */}
            {addBookModalsuccess && (
                <div className="fixed inset-0 flex items-center justify-center "
                    style={{
                        background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8) 100%)',
                    }}>
                    <div className=" p-6 rounded-xl bg-white shadow-lg">
                        <div className='flex justify-center'>

                            <TiTick className='text-green-600 text-4xl  ' />
                            <h2 className="text-lg font-bold mb-4">Success</h2>
                        </div>
                        <p>Your appointment was successfully booked</p>
                        {result?.referenceNumber && (
                            <p className="mt-2 font-semibold text-[#0b58a5]">
                                Reference No: {result.referenceNumber}
                            </p>
                        )}
                    </div>
                </div>
            )}

            {addBookModalFail && (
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

            {addCancelModalsuccess && (
                <div className="fixed inset-0 flex items-center justify-center "
                    style={{
                        background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8) 100%)',
                    }}>
                    <div className=" p-6 rounded-xl bg-white shadow-lg">
                        <div className='flex justify-center'>

                            <TiTick className='text-green-600 text-4xl  ' />
                            <h2 className="text-lg font-bold mb-4">Success</h2>
                        </div>
                        <p>Your Appointment was cancelled</p>
                    </div>
                </div>
            )}

            {addCancelModalFail && (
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

            {addReModalsuccess && (
                <div className="fixed inset-0 flex items-center justify-center "
                    style={{
                        background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8) 100%)',
                    }}>
                    <div className=" p-6 rounded-xl bg-white shadow-lg">
                        <div className='flex justify-center'>

                            <TiTick className='text-green-600 text-4xl  ' />
                            <h2 className="text-lg font-bold mb-4">Success</h2>
                        </div>
                        <p>Your Appoitment was rescheduled</p>
                    </div>
                </div>
            )}

            {addReModalFail && (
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


            {addCheckModalFail && (
                <div className="fixed inset-0 flex items-center justify-center "
                    style={{
                        background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8) 100%)',
                    }}>
                    <div className=" p-6 rounded-xl  bg-white shadow-lg ">
                        <div className='flex justify-center'>
                            <TbXboxX className='text-red-600 text-3xl   ' />
                            <h2 className="text-lg font-bold mb-4 mx-1">Failed</h2>
                        </div>
                        <p>No appointment was booked  </p>
                    </div>
                </div>
            )}

        </div>

    );
};

export default Appointment;
