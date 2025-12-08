"use client";
import { useState } from "react";
import {
  ActiveRefresh,
  AiLogo,
  MessageLogo,
  RefreshLogo,
  SummaryLogo,
} from "../../../icon";
import { ChatModal } from "./chatSection";

export const IngredientSection = () => {
  const [chatModal, setChatModal] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [loading, setLoading] = useState(false);

  const generateIngredients = async () => {
    if (!inputValue) return;

    setLoading(true);
    setIngredients("");

    try {
      const res = await fetch("/api/ingredients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputValue }),
      });

      const data = await res.json();
      if (data.ingredients) {
        setIngredients(data.ingredients);
      } else {
        setIngredients("Failed to generate ingredients.");
      }
    } catch {
      setIngredients(" Server error occurred.");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 pt-6 w-full px-4">
      <div className="flex justify-between w-full max-w-[560px]">
        <div className="flex gap-1 items-center">
          <AiLogo />
          <p className="text-xl font-semibold text-black">
            Ingredient Recognition
          </p>
        </div>

        <div
          className="cursor-pointer"
          onClick={() => {
            setInputValue("");
            setIngredients("");
          }}
        >
          {ingredients ? <ActiveRefresh /> : <RefreshLogo />}
        </div>
      </div>

      <p className="text-sm text-gray-600 w-full max-w-[560px]">
        Describe the food, and AI will detect the ingredients.
      </p>

      <textarea
        placeholder="What dish do you want to cook?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="border-2 border-gray-300 rounded-xl shadow-sm text-black w-full max-w-[560px] h-[130px] p-3 focus:outline-none focus:ring-2 focus:ring-black"
      />

      <div className="w-full max-w-[560px] flex justify-end">
        <button
          onClick={generateIngredients}
          className={`rounded-lg w-[120px] h-10 text-white mt-2 font-medium transition-all ${
            inputValue.length > 0
              ? "bg-black hover:scale-105 cursor-pointer"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Loading..." : "Generate"}
        </button>
      </div>

      <div className="flex flex-col gap-2 w-full max-w-[560px] pt-6">
        <div className="flex gap-1 items-center">
          <SummaryLogo />
          <p className="text-[20px] font-semibold text-black">
            Identified Ingredients
          </p>
        </div>

        <div className="relative text-gray-700 border border-gray-300 rounded-lg p-3 w-full max-h-48 overflow-y-auto bg-white shadow-sm hover:shadow-lg transition-shadow duration-200">
          {loading ? (
            "Generating ingredients..."
          ) : ingredients ? (
            <div className="flex flex-col gap-2">
              {ingredients
                .split("\n")
                .filter((i) => i.trim() !== "")
                .map((item, index) => (
                  <div key={index} className="flex gap-2 items-start">
                    <span className="font-semibold text-black">
                      {index + 1}.
                    </span>
                    <p className="text-gray-700 wrap-break-word">{item}</p>
                  </div>
                ))}
            </div>
          ) : (
            "First, enter a dish name to generate the ingredients."
          )}
        </div>
      </div>

      <div className="w-full max-w-2xl flex justify-end pt-10 cursor-pointer">
        <button onClick={() => setChatModal(true)} className="cursor-pointer">
          <MessageLogo />
        </button>
      </div>

      {chatModal && <ChatModal onClose={() => setChatModal(false)} />}
    </div>
  );
};
