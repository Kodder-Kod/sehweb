"use client";

import Navbar from "@/app/componets/navbar/page";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";





const slides = [
  {
    image: "/website/surgery_hero_3.JPG",
    title: "Our Dedicated Team",
    text: "Meet the compassionate and skilled professionals at Sabatia Eye Hospital, working tirelessly to provide top-tier eye care services.",
  },
  {
    image: "/website/child_patient.JPG",
    title: "Patient-Centered Care",
    text: "Our team of doctors, nurses, and specialists focus on delivering personalized eye care tailored to each patient’s needs.",
  },

  {
    image: "/website/doc_hero_2.JPG",
    title: "Advanced Eye Care Solutions",
    text: "Discover the innovative technologies and treatments used by our expert staff to restore and protect vision.",
  },


  {
    image: "/hero/students1.JPG",
    title: "Empowering the Future of Eye Care",
    text: "Through hands-on training and mentorship, Sabatia Eye Hospital is nurturing a new generation of skilled eye care professionals ready to serve communities across Kenya and beyond."
  },
  {
    image: "/website/poc_hero.JPG",
    title: "Commitment to Excellence",
    text: "With years of expertise, Sabatia Eye Hospital’s staff ensures the highest standards of care in every treatment and procedure.",
  },
];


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


const partners = [
  { name: "Aic", image: "/partners/aic.jpg" },
  { name: "dioraphate", image: "/partners/dioraphte.png" },
  { name: "jkuat", image: "/partners/jkuat.png" },
  { name: "rotary", image: "/partners/rotary.jpg" },
  { name: "cbm", image: "/partners/cbm.jpg" },
  { name: "mmust", image: "/partners/mmust.jpg" },
  { name: "moh", image: "/partners/moh.jpg" },
  { name: "lion", image: "/partners/lion.png" },
  { name: "fred", image: "/partners/fred.webp" },
  { name: "kmtc", image: "/partners/kmtc.png" },
  { name: "friends", image: "/partners/friends_1.jpg" },
  { name: "hindu", image: "/partners/hindu_2.png" },
  { name: "uon", image: "/partners/uon_2.jpg" },
  { name: "cbm_global", image: "/partners/cbm_global.png" },
  { name: "butali", image: "/partners/butali.png" },
];


const services = [
  { title: "Our Services", description: "Explore the wide range of eye care services .", image: "/website/service_home.JPG", link: "/services", },
  { title: "Book Appointment", description: "Schedule an appointment with our specialists ", image: "/website/notebook.jpg", link: "/appointment", },
  { title: "Education & Training", description: "Learn about eye health to protect your vision.", image: "/website/students_hero.JPG", link: "/education", },
  { title: "Get Involved", description: "Join us in our mission to provide better eye care ", image: "/website/people_home.JPG", link: "/involved", },
];


const Homepage = () => {


  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.5, once: false });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);


  return (

    <div className="w-screen"  >

      <div className="h-[90vh] font-sans relative w-full">

        {/* Background & Content Swiper */}

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          className="absolute inset-0 w-full h-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              {/* Background Image */}
              <div className="absolute inset-0 h-full w-full">
                <Image
                  src={slide.image}
                  alt={slide.title}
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


              {/* Centered Content */}
              <div className="relative h-full flex items-center justify-start px-4 sm:px-10 md:px-20 lg:px-30">
                <div className="z-10 text-left text-white px-4 mt-40 rounded-xl h-[28vh]">
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-shadow-xl mt-2 leading-relaxed">
                    {slide.title}
                  </h1>
                  <p className="mt-4 max-w-xl text-md text-shadow-xl leading-relaxed">
                    {slide.text}
                  </p>
                  <button className="mt-6 bg-[#0b58a5] text-white px-5 py-2 rounded-xl text-md font-medium hover:bg-blue-100 hover:text-black transition duration-300 shadow-md">
                    <a href="/about">Learn More</a>
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}

        </Swiper>


        {/* Navbar (Fixed) */}
        <div>
          <Navbar />
        </div>
      </div>

      {/* Quick services section*/}

      <section ref={sectionRef} className="py-10 px-6 text-center bg-gray-100 shadow-inner">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 max-w-6xl mx-auto">

          {services.map((service, index) => (
            <motion.a
              href={service.link}
              key={index}
              className="p-6 shadow-md rounded-2xl hover:shadow-lg transition duration-300 border border-gray-200 sm:h-24 md:h-56 lg:h-56 text-left relative flex flex-col hover:scale-105"
              initial="hidden"
              animate={controls}
              variants={{
                hidden: { opacity: 0, scale: 0.2 },
                visible: { opacity: 1, scale: 1 },
              }}
              transition={{
                duration: 0.2,
                delay: index * 0.2,
                ease: [0.25, 0.8, 0.25, 1],
              }}
            >
              <div className="absolute inset-0 h-full w-full rounded-2xl">
                <Image
                  src={service.image}
                  alt="services pics"
                  loading="lazy"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover object-[center_20%] "
                  style={{ borderRadius: "20px" }}

                />
                {/* Optional dark overlay for contrast */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0) 50%)',
                  }}
                />
              </div>
              <h3 className=" z-20 text-xl sm:text-2xl font-semibold text-white p-2 rounded-lg inline-block mt-10">
                {service.title}
              </h3>

              <p className="z-20 hidden sm:inline-block text-white p-2 rounded-lg text-md sm:text-md">
                {service.description}
              </p>
            </motion.a>
          ))}

        </div>
      </section>

      {/* Who are we */}

      <div
        className="bg-white h-auto p-1 sm:p-4 "

      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="w-full  m-auto rounded-lg sm:p-8"


        >
          <h2 className="text-2xl sm:text-3xl   text-center   text-center font-bold text-[#0b58a5] mb-6 text-center">
            Why Choose Us
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10 lg:gap-16  items-center px-4 sm:px-6 lg:px-12 py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="w-full mx-auto"
            >
              <Image
                src="/website/optical_service.JPG"
                alt="who we are"
                width={600}
                height={600}
                className="rounded-2xl shadow-lg hover:scale-105 transition duration-300 w-[100%] sm:w-[95%] md:max-w-lg lg:max-w-lg mx-auto"


              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              viewport={{ once: false, amount: 0.2 }}
              className=" mt-3 sm:mt-6 md:mt-0 text-black text-md leading-relaxed w-full"
            >
              <p className="text-black mb-4 leading-relaxed">
                <span className="font-semibold">Sabatia Eye Hospital</span> has over two decades of experience restoring vision and transforming lives across Kenya and East Africa. With a legacy built on excellence and compassion, we serve patients with a strong commitment to quality and dignity.
              </p>
              <p className="text-black mb-4 leading-relaxed">
                We offer a broad range of <span className="font-semibold">specialized eye care services</span> including cataract and squint surgeries, pediatric ophthalmology, low vision therapy, and retinal care. Our modern equipment and highly trained professionals ensure precise and effective treatment.
              </p>
              <p className="text-black leading-relaxed">
                As a <span className="font-semibold">not-for-profit community based hospital</span>, we provide <span className="font-semibold">affordable, accessible care</span> through mobile outreaches, satellite clinics, and a robust <span className="font-semibold">eye health training program</span> that empowers the next generation of eye care professionals.
              </p>

            </motion.div>
          </div>


        </motion.div>
      </div>


      {/* The News Room */}

      <div className="relative w-full h-auto bg-blue-100 py-8">
        <div className="absolute inset-0  overflow-hidden">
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
                  className="bg-gray-100  shadow-2xl rounded-2xl"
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

      {/* Our Partners */}

      <div className="bg-white  py-12 px-6  overflow-hidden">
        <h2 className="text-2xl sm:text-3xl   text-center   font-bold text-[#0b58a5] text-center  mb-2 md:mb-15">Our Partners</h2>
        <div className="relative w-full flex overflow-hidden mb-0  md:my-5 ">
          {/* Mobile Grid View */}
          <div className="grid grid-cols-3 gap-2 px-2 sm:hidden">
            {partners.map((partner, index) => (
              <Image
                key={index}
                src={partner.image}
                alt={partner.name}
                width={180}
                height={120}
                className="h-20 object-contain mx-auto"
              />
            ))}
          </div>

          {/* Scrolling View for Tablet and Up */}

          <motion.div
            className="hidden sm:flex min-w-full"
            animate={{ x: ["0%", "-210%"] }} // Move only half the duplicated content
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
          >
            {[...partners, ...partners].map((partner, index) => (
              <Image key={index} src={partner.image} alt={partner.name} width={250} // You can specify the width here
                height={150} className="h-20 md:h-30 object-contain mx-4" />
            ))}
          </motion.div>

        </div>
      </div>

    </div>
  );
}


export default Homepage