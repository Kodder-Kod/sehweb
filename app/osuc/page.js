"use client";

import { useState } from "react";
import Image from "next/image";
import { TbXboxX } from "react-icons/tb";
import { TiTick } from "react-icons/ti";
import { ref, push } from "firebase/database";
import { db } from "../../config";

const OSUCApplicationForm = () => {


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
    age: "",
    county: "",
    postalCode: "",
    postalAddress: "",
    qualifications: "",
    jobLevel: "",
    otherJobLevel: "",
    course: "",
    finance: "",
    intakeMonth: "",
    intakeYear: "",
    declaration: false,
  });

  const [success, setSuccess] = useState(false);
  const [fail, setFail] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // 🚨 THIS LINE STOPS URL QUERY STRING

    try {
      // Reference to "osucApplications" collection
      const osucRef = ref(db, "osucApplications");

      await push(osucRef, {
        name: formData.name || "",
        email: formData.email || "",
        mobile: formData.mobile || "",
        gender: formData.gender || "",
        age: formData.age || "",
        county: formData.county || "",
        postalCode: formData.postalCode || "",
        postalAddress: formData.postalAddress || "",
        qualifications: formData.qualifications || "",
        jobLevel: formData.jobLevel || "",
        otherJobLevel:
          formData.jobLevel === "Other" ? formData.otherJobLevel : "",
        course: formData.course || "",
        finance: formData.finance || "",
        declaration: formData.declaration || false,
        intakeMonth: formData.intakeMonth || "",
        intakeYear: formData.intakeYear || "",
        createdAt: new Date().toISOString()
      });

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

      setFormData({
        name: "",
        email: "",
        mobile: "",
        gender: "",
        age: "",
        county: "",
        postalCode: "",
        postalAddress: "",
        qualifications: "",
        jobLevel: "",
        otherJobLevel: "",
        course: "",
        finance: "",
        intakeMonth: "",
        intakeYear: "",
        declaration: false
      });

    } catch (error) {
      console.error("Firebase submit error:", error);
      setFail(true);
      setTimeout(() => setFail(false), 2000);
    }
  };



  return (


    <div className="flex justify-center items-center min-h-screen bg-blue-100 text-black">
      <div className="bg-white p-6 my-2 rounded-2xl shadow-2xl w-full sm:w-11/12 md:w-9/12 lg:w-2xl xl:w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center ">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center leading-relaxed">
            Ophthalmic Skills Upgrading Course (OSUC) Application Form
          </h1>
          <Image
            src="/seh_logo.png"
            alt="Sabatia Eye Hospital Logo"
            width={160}
            height={100}
            className="w-40 h-auto"
          />
        </div>

        <div className="p-6 max-w-full mx-auto bg-white shadow-xl rounded-2xl">
          {/* Info */}
          <div className="mb-6 p-4 border-l-4 border-[#0b58a5] rounded-md shadow-sm">
            <p className="text-black text-md leading-relaxed">
              <span className="font-semibold text-[#0b58a5] text-lg">Sabatia Eye Hospital</span>,
              in partnership with the Kenya Government (Ministry of Health) and CBM,
              introduced the Ophthalmic Skills Upgrading Course (OSUC) in 2007 under Vision 2030.
              The program equips healthcare workers with essential ophthalmic skills to improve access to affordable and quality eye care services, especially at the community level.
              Applications for the <span className="font-semibold">OSUC intake</span> are now open.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-3" onSubmit={handleSubmit}>
            <label className="block font-medium">Full Name
              <span className="text-red-500"> *</span> </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            <label className="block font-medium">Email Address
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            <label className="block font-medium">Mobile Number
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            {/* Gender */}
            <label className="block font-medium">Gender
              <span className="text-red-500"> *</span>
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            >
              <option value="" disabled>Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <label className="block font-medium">Age
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            <label className="block font-medium">Home County
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="text"
              name="county"
              value={formData.county}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            <label className="block font-medium">Postal Code
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            <label className="block font-medium">Postal Address
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="text"
              name="postalAddress"
              value={formData.postalAddress}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            <label className="block font-medium">Qualifications
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="text"
              name="qualifications"
              value={formData.qualifications}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />

            {/* Job Level */}
            <label className="block font-medium">Job Level
              <span className="text-red-500"> *</span>
            </label>
            <select
              name="jobLevel"
              value={formData.jobLevel}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            >
              <option value="" disabled>Select job level</option>
              <option value="Nurse">Nurse</option>
              <option value="Clinical Officer">Clinical Officer</option>
              <option value="Other">Other</option>
            </select>

            {formData.jobLevel === "Other" && (
              <input
                type="text"
                name="otherJobLevel"
                placeholder="Specify your job level"
                value={formData.otherJobLevel}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              />
            )}

            {/* Course */}
            <label className="block font-medium">Course
              <span className="text-red-500"> *</span>
            </label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            >
              <option value="" disabled>Select course</option>
              <option value="OSUC General">OSUC General</option>
              <option value="Refraction and Low Vision">Refraction and Low Vision</option>
            </select>

            <label className="block font-medium">Intake Month</label>
            <select name="intakeMonth" value={formData.intakeMonth} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
              <option value="" disabled>Select Month</option>
              <option value="April">April</option>
              <option value="May">May</option>
              <option value="August">August</option>
            </select>


            <label className="block font-medium">Intake Year </label>
            <select name="intakeYear" value={formData.intakeYear} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" required>
              <option value="" disabled>Select Year</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
              <option value="2028">2028</option>
            </select>



            <label className="block font-medium">How do you finance your studies?
              <span className="text-red-500"> *</span>
            </label>
            <input
              type="text"
              name="finance"
              value={formData.finance}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b58a5] outline-none"
              required
            />


            {/* Declaration */}
            <div className="flex items-center gap-2 mt-5">
              <input
                type="checkbox"
                name="declaration"
                checked={formData.declaration}
                onChange={handleChange}
                required
              />
              <label>I declare that the information given is true
                <span className="text-red-500"> *</span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-1/3 bg-[#0b58a5] text-white py-2 rounded-lg font-semibold mt-2 hover:bg-blue-400 hover:text-black transition-all"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {success && (
        <div className="fixed inset-0 flex items-center justify-center"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.8) 100%)' }}>
          <div className="p-6 rounded-xl bg-white shadow-lg">
            <div className="flex justify-center items-center space-x-2">
              <TiTick className="text-green-600 text-4xl" />
              <h2 className="text-lg font-bold">Success</h2>
            </div>
            <p>Your application has been submitted successfully.</p>
          </div>
        </div>
      )}

      {/* Fail Modal */}
      {fail && (
        <div className="fixed inset-0 flex items-center justify-center"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.8) 100%)' }}>
          <div className="p-6 rounded-xl bg-white shadow-lg">
            <div className="flex justify-center items-center space-x-2">
              <TbXboxX className="text-red-600 text-4xl" />
              <h2 className="text-lg font-bold">Failed</h2>
            </div>
            <p>Something went wrong. Please try again.</p>
          </div>
        </div>
      )}
    </div>




  );
};

export default OSUCApplicationForm;
