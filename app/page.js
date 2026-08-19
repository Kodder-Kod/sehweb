"use client";

import Image from "next/image";
import { useState } from "react";
import Homepage from "./home/page";
import Navbar from "./componets/navbar/page";
import About from "./about/page";
import TawkSetup from "./componets/tawkto/page";

export default function Home() {
  return (

    <div>

      <Homepage />
      <TawkSetup />

    </div>

  );
}