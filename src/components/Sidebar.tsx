"use client";
import React from "react";
import { useState } from "react";
import iconMenu from "../app/assets/icon-menu.svg";
import iconCloseMenu from "../app/assets/icon-close-menu.svg";
import arrowUp from "../app/assets/icon-arrow-up.svg";
import arrowDown from "../app/assets/icon-arrow-down.svg";
import { tabData } from "@/app/assets/tabData";
import TabItem from "./TabItem";

type SidebarProps = {
  open: boolean;
  toggleSidebar: (v: boolean) => void;
};

const Sidebar = ({ open, toggleSidebar }: SidebarProps) => {
  const [openFeatures, setOpenFeaturesTab] = useState(false);
  const [openCompany, setOpenCompanyTab] = useState(false);
  return (
    <div className="text-[var(--Gray-500)] bg-white fixed right-0 w-2xs h-full rounded-l-2xl">
      <div
        className="p-6 flex justify-end"
        onClick={() => {
          toggleSidebar(open);
        }}
      >
        {" "}
        {open ? (
          <img
            src={iconCloseMenu.src}
            alt="Icon Close Menu"
            className="cursor-pointer"
          />
        ) : (
          <img src={iconMenu.src} alt="Icon Menu" className="cursor-pointer" />
        )}
      </div>

      <ul className="p-12 flex gap-4 flex-col items-start ">
        <li
          onClick={() => {
            setOpenFeaturesTab(!openFeatures);
          }}
          className="flex  flex-col gap-2 items-center cursor-pointer"
        >
          <div className="flex items-center gap-6">
            <span className="hover:text-[var(--Gray-950)]">Features</span>{" "}
            {!openFeatures ? (
              <img src={arrowUp.src} alt="Arrow Up Icon" />
            ) : (
              <img src={arrowDown.src} alt="Arrow Down Icon" />
            )}
          </div>

          {openFeatures && (
            <div className=" relative left-6">
              <ul className="flex flex-col gap-4  justify-start">
                {tabData.map((item) => {
                  return (
                    <li key={item.id}>
                      <TabItem
                        icon={item.icon.src}
                        text={item.text}
                        alternative={item.alternative}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </li>
        <li
          onClick={() => {
            setOpenCompanyTab(!openCompany);
          }}
          className="flex  flex-col gap-2 items-center cursor-pointer"
        >
          <div className="flex items-center gap-6">
            <span className="hover:text-[var(--Gray-950)]">Company</span>{" "}
            {!openCompany ? (
              <img src={arrowUp.src} alt="Arrow Up Icon" />
            ) : (
              <img src={arrowDown.src} alt="Arrow Down Icon" />
            )}
          </div>

          {openCompany && (
            <div className=" relative left-6">
              <ul className="flex flex-col gap-4 justify-start">
                <li className="hover:text-[var(--Gray-950)]">History</li>
                <li className="hover:text-[var(--Gray-950)]">Our Team</li>
                <li className="hover:text-[var(--Gray-950)]">Blog</li>
              </ul>
            </div>
          )}
        </li>
        <li className="hover:text-[var(--Gray-950)] cursor-pointer">Careers</li>
        <li className="hover:text-[var(--Gray-950)] cursor-pointer">About</li>
      </ul>
    </div>
  );
};

export default Sidebar;
