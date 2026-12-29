"use client";

import { useState } from "react";

const RUPEES_PER_HOUR = 80;
const DAYS = 30;

export function VmBill() {
  const [days, setDays] = useState(3);
  const bill = days * 24 * RUPEES_PER_HOUR;

  let message = "Time pe band kiya. Shabash.";
  if (days === DAYS) message = "Poora mahina chalta raha. Boss ka call aa raha hai.";
  else if (days >= 10) message = "Koi use nahi kar raha, meter phir bhi chal raha hai.";
  else if (days > 0) message = "Testing 2 ghante ki thi, bill din ka.";

  return (
    <>
      <p className="text-mist">VM band karna bhool gaya, bill:</p>
      <p className={`led text-5xl tabular-nums sm:text-6xl ${days >= 10 ? "text-alert" : ""}`}>
        ₹{bill.toLocaleString("en-IN")}
      </p>
      <div aria-hidden="true" className="mt-5 grid grid-cols-10 gap-1.5">
        {Array.from({ length: DAYS }, (_, day) => (
          <span
            key={day}
            className={`h-7 rounded-md ${day >= days ? "bg-rule" : days >= 10 ? "bg-alert" : "bg-led"}`}
          />
        ))}
      </div>
      <label className="mt-5 block">
        Kitne din chalta raha: {days}
        <input
          type="range" min="0" max={DAYS} value={days}
          onChange={(event) => setDays(Number(event.target.value))}
          className="h-11 w-full accent-brand"
        />
      </label>
      <p role="status" className="min-h-14 font-semibold sm:min-h-7">{message}</p>
      <p className="mt-2 text-base text-mist">
        Example rate ₹{RUPEES_PER_HOUR} per hour. Asli rate provider, region aur size pe depend karta hai.
      </p>
    </>
  );
}
