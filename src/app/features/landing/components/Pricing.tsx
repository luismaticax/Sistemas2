"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import ToggleGroup from "./ToggleGroup";

const difficultyOptions: {
  label: string;
  value: "superbeginner" | "beginner" | "intermediate";
}[] = [
  { label: "Superbeginner", value: "superbeginner" },
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
];

type Difficulty = "superbeginner" | "beginner" | "intermediate";

const linkMap = {
  superbeginner: {
    singlebook: "https://nerdyspanish.simplybook.me/v2/#book-class/service/33",
    packbook: "https://nerdyspanish.simplybook.me/v2/#book-class/service/32",
  },
  beginner: {
    singlebook: "https://nerdyspanish.simplybook.me/v2/#book-class/service/18",
    packbook: "https://nerdyspanish.simplybook.me/v2/#book-class/service/12",
  },
  intermediate: {
    singlebook: "https://nerdyspanish.simplybook.me/v2/#book-class/service/17",
    packbook: "https://nerdyspanish.simplybook.me/v2/#book-class/service/9",
  },
} as const;

const Pricing = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [cardsVisible, setCardsVisible] = useState(true);

  useEffect(() => {
    // Fade out cards when difficulty changes
    setCardsVisible(false);

    // Fade back in after a short delay
    const timer = setTimeout(() => {
      setCardsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [difficulty]);

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
  };

  return (
    <section
      id="pricing"
      className="bg-gradient-to-b from-orange-50 to-orange-100/30 py-4"
    >
      <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px] pb-2 lg:pb-3">
        {/* Title */}
        <div className="max-w-2xl mx-auto text-center mb-3">
          <h2 className="scroll-m-20 text-2xl font-bold tracking-tight text-foreground sm:text-3xl mb-2">
            How Crosstalk lessons work
          </h2>
          <p className="text-muted-foreground">
            Choose the pack that works best for your Spanish learning journey
          </p>
        </div>
        {/* End Title */}
        <ToggleGroup
          options={difficultyOptions}
          value={difficulty}
          onChange={(val) => handleDifficultyChange(val as Difficulty)}
        />
        {/* Grid */}
        <div className="mt-2 flex justify-center">
          <div
            className={`grid md:grid-cols-2 gap-4 max-w-5xl w-full px-4 transition-all duration-300 ${
              cardsVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* One-Time Session Card */}
            <Card
              className={`flex flex-col border-2 border-transparent hover:border-orange-300 transition-all duration-300 h-full shadow-sm hover:shadow-md ${
                cardsVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <CardHeader className="text-center pb-2 pt-4 px-3">
                <CardTitle className="text-xl font-bold text-foreground mb-2">
                  Single Lesson
                </CardTitle>
                <div className="flex items-baseline justify-center gap-2 mb-1">
                  <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                    $10
                  </span>
                </div>
                <CardDescription className="text-sm text-muted-foreground">
                  per session
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-4 pb-4">
                <p className="text-center text-muted-foreground mb-4 text-sm">
                  Perfect to try Crosstalk or occasional practice
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-3">
                    <CheckIcon className="flex-shrink-0 h-6 w-6 text-amber-600 mt-0.5" />
                    <span className="text-foreground">
                      1 live Crosstalk session (50 minutes).
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckIcon className="flex-shrink-0 h-6 w-6 text-amber-600 mt-0.5" />
                    <span className="text-foreground">
                      Meet the group and experience the method.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckIcon className="flex-shrink-0 h-6 w-6 text-amber-600 mt-0.5" />
                    <span className="text-foreground">
                      Quality-focused learning: we keep groups small.
                    </span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="mt-auto px-3 pb-4 pt-0">
                {linkMap[difficulty] && (
                  <a
                    href={linkMap[difficulty].singlebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      size="lg"
                      className="w-full h-10 text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-orange-200 border-amber-400 text-amber-700 hover:bg-amber-50"
                      variant={"outline"}
                    >
                      Book Session
                    </Button>
                  </a>
                )}
              </CardFooter>
            </Card>

            {/* Monthly Subscription Card */}
            <Card
              className={`relative flex flex-col border-2 border-orange-300 bg-gradient-to-b from-amber-50 to-white overflow-hidden h-full shadow-md hover:shadow-lg transition-shadow duration-300 ${
                cardsVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {/* Popular Badge */}
              <div className="absolute top-4 right-4">
                <Badge className="uppercase text-xs font-bold tracking-wide py-1 px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-sm">
                  Most Popular
                </Badge>
              </div>

              <CardHeader className="text-center pb-2 pt-6 px-3 relative z-10">
                <CardTitle className="text-xl font-bold text-foreground mb-2">
                  4-Session Pack
                </CardTitle>
                <div className="flex items-baseline justify-center gap-2 mb-1">
                  <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                    $30
                  </span>
                </div>
                <CardDescription className="text-sm text-muted-foreground">
                  per month (save 25%)
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-4 pb-4 relative z-10">
                <p className="text-center text-muted-foreground mb-4 text-sm">
                  Weekly sessions to build real Spanish comprehension
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-3">
                    <CheckIcon className="flex-shrink-0 h-6 w-6 text-amber-600 mt-0.5" />
                    <span className="text-foreground">
                      4 live Crosstalk sessions per month (1 per week)
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckIcon className="flex-shrink-0 h-6 w-6 text-amber-600 mt-0.5" />
                    <span className="text-foreground">
                      Build continuous momentum with weekly practice.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckIcon className="flex-shrink-0 h-6 w-6 text-amber-600 mt-0.5" />
                    <span className="text-foreground">
                      Quality-focused learning: we keep groups small
                    </span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="mt-auto px-3 pb-4 pt-0 relative z-10">
                {linkMap[difficulty] && (
                  <a
                    href={linkMap[difficulty].packbook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      size="lg"
                      className="w-full h-10 text-sm font-medium bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-600 transition-all duration-500 hover:shadow-lg hover:shadow-orange-300/50 text-white"
                    >
                      Start Learning Now
                    </Button>
                  </a>
                )}
              </CardFooter>

              {/* Decorative elements */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400"></div>
            </Card>
          </div>
        </div>
        {/* End Grid */}
      </div>
    </section>
  );
};

export default Pricing;
