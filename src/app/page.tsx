"use client";
import logo from "./assets/logo.svg";
import iconMenu from "./assets/icon-menu.svg";
import iconCloseMenu from "./assets/icon-close-menu.svg";
import Image from "next/image";
import TabBar from "@/components/TabBar";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const toggleSidebar = (v: boolean) => {
    setOpenSidebar(!v);
  };
  return (
    <main className="relative min-h-screen">
      <nav className="p-4 md:pt-6 md:px-10 lg:p-6 flex justify-between mb-6 ">
        <div className="flex gap-20 items-center ">
          <img src={logo.src} alt="logo" />
          <TabBar />
        </div>

        <div className="flex " onClick={() => toggleSidebar(openSidebar)}>
          {!openSidebar ? (
            <img
              src={iconMenu.src}
              alt="sandwich-menu"
              className="lg:hidden cursor-pointer"
            />
          ) : (
            <img
              src={iconCloseMenu.src}
              alt="sandwich-menu close icon"
              className="lg:hidden cursor-pointer"
            />
          )}
        </div>

        <div className="flex gap-10 hidden lg:block">
          <button className="cursor-pointer text-[var(--Gray-500)] hover:text-[var(--Gray-950)] font-medium  px-6 py-2  ">
            Login
          </button>
          <button
            className=" border-2 hover:text-[var(--Gray-950)]
           hover:border-[var(--Gray-950)] cursor-pointer text-[var(--Gray-500)] font-medium  px-6 py-2 rounded-[15px] "
          >
            Register
          </button>
        </div>
      </nav>

      <div className=" flex justify-center flex-col lg:flex-row lg:max-w-[1145px] mx-auto ">
        <Image
          src="/image-hero-mobile.png"
          alt="hero"
          width={1000}
          height={1000}
          className="object-cover lg:hidden"
        />
        <div className=" mt-12 p-4 flex lg:items-start lg:text-left gap-6 flex-col lg:justify-end items-center text-center  ">
          <h1 className="font-bold text-[var(--Gray-950)] text-4xl md:text-[64px] lg:text-[80px]">
            Make remote work
          </h1>
          <p className="text-[var(--Gray-500)] font-medium md:text-lg max-w-[450px] ">
            Get your team in sync, no matter your location. Streamline
            processes, create team rituals, and watch productivity soar.
          </p>
          <button
            className="bg-[var(--Gray-950)] border-1 hover:bg-[var(--Gray-50)]
           hover:text-[var(--Gray-950)] cursor-pointer text-gray-50 font-bold lg:text-lg px-6 py-2 rounded-[15px] "
          >
            Learn more
          </button>
          <div className="flex justify-between  w-[75%] mt-10 align-center">
            <div>
              <Image
                src="/client-databiz.svg"
                alt="hero"
                width={80}
                height={50}
                className="object-cover"
              />
            </div>
            <div>
              <Image
                src="/client-audiophile.svg"
                alt="hero"
                width={50}
                height={50}
                className="object-cover"
              />
            </div>
            <div>
              {" "}
              <Image
                src="/client-meet.svg"
                alt="hero"
                width={80}
                height={50}
                className="object-cover"
              />
            </div>

            <div>
              <Image
                src="/client-maker.svg"
                alt="hero"
                width={80}
                height={50}
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <Image
          src="/image-hero-desktop.png"
          alt="hero"
          width={500}
          height={500}
          className="object-cover hidden lg:block"
        />
      </div>
      <div
        className={`fixed inset-0 z-10 bg-black/65 transition-opacity duration-200
          ${
            openSidebar
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        onClick={() => {
          toggleSidebar(openSidebar);
        }}
        aria-hidden="true"
      />
      {openSidebar && (
        <div className="fixed inset-y-0 lg:hidden z-10  ">
          <Sidebar open={openSidebar} toggleSidebar={toggleSidebar} />
        </div>
      )}
    </main>
  );
}
