"use client"
import { useState } from "react";
import Image from 'next/image';
import { searchData } from "@/app/componets/search/searchdata";
import Navbar from "@/app/componets/navbar/page";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();

    // Extract individual keywords, ignoring common punctuation
    const keywords = query
      .toLowerCase()
      .split(/[\s,.\-!?]+/) // split by space or punctuation
      .filter(Boolean); // remove empty strings

    // Search for pages that match any of the keywords
    const matchingPages = searchData.filter((page) =>
      page.tags.some((tag) =>
        keywords.some((keyword) => tag.toLowerCase().includes(keyword))
      )
    );

    setResults(matchingPages);
  };


  return (

    <div>

      <div className="h-[60vh] font-sans">
        {/* Background Image */}
        <div className="absolute inset-0 h-[60%] w-full">
          <Image
            src="/hero/about_hero.JPG"
            alt="about hero"
            width={1920}
            height={1080}
            loading="lazy"
            className="w-full h-full object-cover sm:object-[center_30%] md:object-[center_25%] object-[center_20]"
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
              <h1 className="text-3xl md:text-5xl font-extrabold text-shadow-lg ">Search Page</h1> {/* Added text shadow */}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 w-full sm:max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-[#0b58a5] ">Search Our Site</h1>
        <form onSubmit={handleSearch} className="mb-6 flex items-center">
          <input
            type="text"
            placeholder="Search by tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-2 p-3 w-full rounded-lg focus:outline-none focus:ring-1"
            required
          />
          <button
            type="submit"
            className="ml-4 px-6 py-3 bg-[#0b58a5]  text-white rounded-lg hover:bg-blue-500 transition"
          >
            Search
          </button>
        </form>


        <div>

          <ul className="space-y-4">
            {results.map((page, index) => (
              <li key={index} className="border-b-2 border-blue-300 pb-4">
                <a
                  href={page.url}
                  className="text-xl text-[#0b58a5]  font-semibold hover:underline"
                >
                  {page.title}
                </a>
                <p className="text-md text-gray-700 mt-2">{page.description}</p>
                <p className="mt-4 text-sm text-gray-500">
                  Want to know more?{" "}
                  <a
                    href={page.url}
                    className="font-semibold text-[#0b58a5]  hover:underline"
                  >
                    View full details
                  </a>
                </p>
              </li>
            ))}
          </ul>

        </div>

      </div>
    </div>
  );
}
