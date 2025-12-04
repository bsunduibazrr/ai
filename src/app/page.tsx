"use client";
import { useState } from "react";
import { AnalysisSection } from "./features/analysisSection";
import { IngredientSection } from "./features/ingredientSection";
import { ImgCreatorSection } from "./features/imageCreatorSection";

export default function Home() {
  const [activeTab, setActiveTab] = useState<
    "analysis" | "ingredient" | "creator"
  >("analysis");

  const tabs = [
    { id: "analysis", label: "Image Analysis" },
    { id: "ingredient", label: "Ingredient Recognition" },
    { id: "creator", label: "Image Creator" },
  ];

  return (
    <div className="flex justify-center bg-black min-h-screen pt-6 px-3">
      <div className=" w-full  max-w-[580px] min-h-screen bg-linear-to-br  from-gray-50 via-white to-gray-100  pt-6  flex flex-col items-center gap-6  rounded-2xl  shadow-xl      ">
        <div className="pt-6 pl-4 w-full">
          <p className="text-[20px] text-black font-semibold max-sm:text-[18px]">
            Sundui's AI Tools
          </p>
        </div>

        <div className="w-full h-0.5 bg-gray-300"></div>

        <div className=" flex  justify-center  items-center  gap-1  bg-gray-100  w-[95%] h-10  rounded-xl  p-0.5  shadow-md ">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`flex-1 h-8 flex items-center justify-center rounded-lg cursor-pointer transition-all duration-300
                ${
                  activeTab === tab.id
                    ? "bg-white text-black shadow-inner font-semibold"
                    : "text-gray-500 hover:text-black hover:bg-gray-300"
                }`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              <p className="text-[15px] font-semibold max-sm:text-[12px]">
                {tab.label}
              </p>
            </div>
          ))}
        </div>

        <div className="w-full px-3 max-sm:px-2">
          {activeTab === "analysis" && <AnalysisSection />}
          {activeTab === "ingredient" && <IngredientSection />}
          {activeTab === "creator" && <ImgCreatorSection />}
        </div>
      </div>
    </div>
  );
}
