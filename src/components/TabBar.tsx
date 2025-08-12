"use client";

import arrowUp from "../app/assets/icon-arrow-up.svg";
import arrowDown from "../app/assets/icon-arrow-down.svg";
import { tabData } from "@/app/assets/tabData";
import { useState } from "react";
import TabItem from "./TabItem";

const TabBar = () => {
  const [openFeatures, setOpenFeaturesTab] = useState(false);
  const [openCompany, setOpenCompanyTab] = useState(false);

  return (
    <div className="hidden lg:block text-[var(--Gray-500)] ">
      <ul className="flex gap-12">
        <li
          onClick={() => {
            setOpenFeaturesTab(!openFeatures);
          }}
          className="flex gap-2 items-center cursor-pointer relative"
        >
          <span className="hover:text-[var(--Gray-950)]">Features</span>{" "}
          {!openFeatures ? (
            <img src={arrowUp.src} alt="Arrow Up Icon" />
          ) : (
            <img src={arrowDown.src} alt="Arrow Down Icon" />
          )}
          {openFeatures && (
            <div className="bg-white p-6 absolute top-10 right-0 rounded-2xl ">
              <ul className="flex flex-col gap-4 justify-start">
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
          className="flex gap-2 items-center cursor-pointer relative"
        >
          <span className="hover:text-[var(--Gray-950)]">Company</span>{" "}
          {!openCompany ? (
            <img src={arrowUp.src} alt="Arrow Up Icon" />
          ) : (
            <img src={arrowDown.src} alt="Arrow Down Icon" />
          )}
          {openCompany && (
            <div className="bg-white p-6 absolute top-10 right-0 rounded-2xl ">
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

export default TabBar;
