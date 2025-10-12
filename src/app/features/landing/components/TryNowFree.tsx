"use client";
import React, { useState } from "react";

const difficultyOptions: {
  label: string;
  value: "superbeginner" | "beginner" | "intermediate";
}[] = [
  { label: "Superbeginner", value: "superbeginner" },
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
];

type Difficulty = "superbeginner" | "beginner" | "intermediate";

const TryNowFree = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [hoveredDifficulty, setHoveredDifficulty] = useState<Difficulty | null>(null);

  // TODO: Add the actual booking links when provided by user
  const getBookingLink = (level: string) => {
    // Placeholder links - user will provide actual links
    const links = {
      superbeginner:
        "https://nerdyspanish.simplybook.me/v2/#book-class/service/49",
      beginner: "https://nerdyspanish.simplybook.me/v2/#book-class/service/20",
      intermediate:
        "https://nerdyspanish.simplybook.me/v2/#book-class/service/19",
    };
    return links[level as keyof typeof links] || links.beginner;
  };

  return (
    <section
      id="trynowfree"
      className="bg-gradient-to-b from-blue-50 to-blue-100/30 py-8"
    >
      <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px]">
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            Try any of our groups for free!
          </h2>
          <p className="text-lg text-muted-foreground">
            Experience our unique Crosstalk method with a free trial session.
            Choose your level and book your spot!
          </p>
        </div>
        {/* End Title */}

        {/* Difficulty Buttons as Direct Links */}
        <div className="flex justify-center gap-2 mb-8">
          {difficultyOptions.map((option) => (
            <a
              key={option.value}
              href={getBookingLink(option.value)}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-6 py-2 rounded-full font-semibold border transition-all duration-200 text-base cursor-pointer
                ${
                  hoveredDifficulty === option.value
                    ? "bg-orange-500 text-white border-orange-500 shadow-lg"
                    : "bg-white text-orange-500 border-orange-300 hover:bg-orange-50"
                }
              `}
              onMouseEnter={() => setHoveredDifficulty(option.value)}
              onMouseLeave={() => setHoveredDifficulty(null)}
            >
              {option.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TryNowFree;
