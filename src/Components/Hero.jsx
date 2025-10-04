import React from "react";
import Button from "./Button";

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col gap-10 items-center justify-center text-center max-w-[900px] w-full mx-auto p-4">
      <div className="flex flex-col gap-4">
        <p className="">IT'S TIME TO GET</p>
        <h1 className="uppercase font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
          Harrish<span className="text-blue-500">gym</span>
        </h1>
      </div>
      <p className="text:sm md:text-base font-light">
        I hereby acknowledgement that I may become{" "}
        <span className="text-blue-400 font-medium">unbelievable Warrior</span>{" "}
        and accept all risks of becoming the local{" "}
        <span className="text-blue-400 font-medium">titan of discipline</span>,
        afflicted with an insatiable hunger for progress, able to accidentally
        inspire others simply by walking into a room.
      </p>
      <Button
        func={() => {
          window.location.href = "#generate";
        }}
        text={"Accept & Begin"}
      />
    </div>
  );
}
