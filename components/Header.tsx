import React from "react";
import { ShineBorder } from "./magicui/shine-border";

export default function Header() {
  return (
    <header className="flex items-center justify-between max-w-7xl w-full mx-auto py-4 ">
      <ShineBorder
        className="relative size-10 text-4xl rounded-lg"
        color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
      >
        DownloadGram
      </ShineBorder>
      <div className="text-5xl">FAQs</div>
    </header>
  );
}
