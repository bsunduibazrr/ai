"use client";
import { useState, ChangeEvent } from "react";
import {
  ActiveRefresh,
  AiLogo,
  DeleteLogo,
  MessageLogo,
  RefreshLogo,
  SendLogo,
  SummaryLogo,
} from "../../../icon";
import { ChatModal } from "./chatSection";

export const AnalysisSection = () => {
  const [chatModal, setChatModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "You said: " + input },
      ]);
    }, 500);

    setInput("");
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      setCaption(null);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;
    setLoading(true);

    try {
      const blob = await fetch(selectedImage).then((res) => res.blob());
      const form = new FormData();
      form.append("image", blob, "image.png");

      const result = await fetch("/api/generate", {
        method: "POST",
        body: form,
      });

      const data = await result.json();

      setCaption(
        data.objects
          .map(
            (obj: { label: string; score: number }) =>
              obj.label + " => " + Math.round(obj.score * 100) + "%"
          )
          .join(", ")
      );
    } catch (error) {
      setCaption("Failed to analyze image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 pt-6 w-full px-3 md:px-0">
      <div className="flex w-full max-w-2xl justify-between">
        <div className="flex gap-1 items-center">
          <AiLogo />
          <p className="text-xl font-semibold text-black">Image Analysis</p>
        </div>

        <button
          className="cursor-pointer"
          onClick={() => {
            setSelectedImage(null);
            setCaption(null);
          }}
        >
          {caption ? <ActiveRefresh /> : <RefreshLogo />}
        </button>
      </div>

      <p className="text-sm text-gray-600 w-full max-w-2xl">
        Upload a food photo, and AI will detect the ingredients.
      </p>

      <label className="cursor-pointer w-full max-w-2xl">
        <div className="flex flex-col border-2 border-gray-300 p-3 rounded-xl items-center bg-white shadow-sm">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          {selectedImage ? (
            <div className="relative">
              <img
                src={selectedImage}
                className="w-48 h-32 object-cover rounded-md"
              />
              <div
                className="absolute bottom-1 right-1 cursor-pointer"
                onClick={() => {
                  setSelectedImage(null);
                  setCaption(null);
                }}
              >
                <DeleteLogo />
              </div>
            </div>
          ) : (
            <p className="text-black text-center">
              Choose File <span className="text-gray-500">JPG / PNG</span>
            </p>
          )}
        </div>
      </label>

      <div className="w-full max-w-2xl flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={!selectedImage || loading}
          className={`rounded-lg w-28 h-10 text-white mt-2 font-medium transition-all ${
            selectedImage
              ? "bg-black hover:scale-105 cursor-pointer"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div className="w-full max-w-2xl flex flex-col gap-2 pt-4">
        <div className="flex gap-1 items-center">
          <SummaryLogo />
          <p className="text-lg font-semibold text-black">
            Here is the summary
          </p>
        </div>

        <div className="relative border border-gray-300 rounded-lg p-3 w-full max-h-48 overflow-y-auto bg-white text-black shadow-sm">
          <p className="whitespace-pre-wrap wrap-break-word">
            {loading
              ? "Detecting objects..."
              : caption || "First, upload an image to analyze."}
          </p>

          {caption && (
            <button
              onClick={() => navigator.clipboard.writeText(caption)}
              className="absolute top-3 right-2 text-sm text-gray-500 hover:text-black"
              title="Copy text"
            >
              📋
            </button>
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
