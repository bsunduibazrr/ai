"use client";
import { useState } from "react";
import {
  ActiveRefresh,
  AiLogo,
  GalleryLogo,
  MessageLogo,
  RefreshLogo,
} from "../../../icon";
import { ChatModal } from "./chatSection";

export const ImgCreatorSection = () => {
  const [chatModal, setChatModal] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const token = process.env.NEXT_PUBLIC_TOKEN;
  console.log(token, "token");

  const handleGenerate = async () => {
    if (!inputValue) return;
    setLoading(true);
    setGeneratedImg(null);

    try {
      const res = await fetch("/api/creator", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ prompt: inputValue }),
      });

      if (!res.ok) {
        console.log("Server error", await res.text());
        return;
      }

      const data = await res.json();
      if (data.image) {
        setGeneratedImg(`data:image/png;base64,${data.image}`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 pt-6 w-full px-4">
      <div className="flex justify-between w-full max-w-[560px]">
        <div className="flex gap-1 items-center">
          <AiLogo />
          <p className="text-xl font-semibold text-black">Food Image Creator</p>
        </div>

        <button onClick={() => setInputValue("")} className="cursor-pointer">
          {generatedImg ? <ActiveRefresh /> : <RefreshLogo />}
        </button>
      </div>

      <p className="text-sm text-gray-600 w-full max-w-[560px]">
        What food image do you want? Describe it briefly.
      </p>

      <textarea
        placeholder="Describe the food"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="border-2 border-gray-300 rounded-xl shadow-sm text-black 
          w-full max-w-[560px] h-[130px] p-3 focus:outline-none focus:ring-2 
          focus:ring-black"
      />

      <div className="w-full max-w-[560px] flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={!inputValue || loading}
          className={`rounded-lg w-[120px] h-10 text-white mt-2 font-medium flex items-center justify-center transition-all ${
            inputValue
              ? "bg-black hover:scale-105 cursor-pointer"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div className="w-full max-w-[560px] flex flex-col gap-3 pt-6">
        <div className="flex gap-1 items-center">
          <GalleryLogo />
          <p className="text-[20px] font-semibold text-black">Result</p>
        </div>

        <div className="flex justify-start">
          {generatedImg ? (
            <img
              src={generatedImg}
              alt="generated"
              className="w-full max-w-[360px] h-auto rounded-lg shadow-md"
            />
          ) : (
            <p className="text-sm text-gray-500">
              {loading
                ? "Generating Image..."
                : "First, enter your text to generate an image."}
            </p>
          )}
        </div>
      </div>

      <div className="w-full max-w-2xl flex justify-end items-end pt-10 cursor-pointer">
        <button onClick={() => setChatModal(true)} className="cursor-pointer">
          <MessageLogo />
        </button>
      </div>

      {chatModal && <ChatModal onClose={() => setChatModal(false)} />}
    </div>
  );
};
