"use client";

import { useState } from "react";

const LAYERS = ["Data", "App code", "Runtime", "Operating system", "Server machine"];

// `yours` counts layers from the top that you look after.
const MODELS = [
  { name: "Apna server", home: "Apna ghar: nal tapke toh plumber tu hi bula.", yours: 5 },
  { name: "IaaS", home: "Khaali flat: deewar mili, furniture tera. Jaise AWS EC2.", yours: 4 },
  { name: "PaaS", home: "Furnished flat: bas code leke aa aur reh.", yours: 2 },
  { name: "SaaS", home: "Hotel: sab ready. Phir bhi apna saamaan khud sambhaal.", yours: 1 },
];

export function CloudStack() {
  const [model, setModel] = useState(MODELS[0]);

  return (
    <>
      <div className="flex flex-wrap gap-3">
        {MODELS.map((option) => (
          <button
            key={option.name}
            type="button"
            aria-pressed={model === option}
            onClick={() => setModel(option)}
            className={`btn ${model === option ? "btn-brand" : ""}`}
          >
            {option.name}
          </button>
        ))}
      </div>
      <p role="status" className="mt-5 min-h-14 text-xl font-semibold sm:min-h-7">{model.home}</p>
      <ul className="mt-4 space-y-1.5">
        {LAYERS.map((layer, index) => {
          const isYours = index < model.yours;
          return (
            <li
              key={layer}
              className={`flex min-h-12 items-center justify-between gap-4 rounded-md px-4 font-semibold ${
                isYours ? "bg-brand text-board" : "bg-rule"
              }`}
            >
              {layer}
              <span>{isYours ? "Tu" : "Provider"}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
