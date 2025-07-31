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
import React, { useState } from "react";
import ToggleGroup from "./ToggleGroup";
import Link from "next/link";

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
  return (
    <section
      id="pricing"
      className="bg-gradient-to-b from-orange-50 to-orange-100/30 py-8"
    >
      <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px] pb-2 lg:pb-3">
        {/* Title */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-3">
            How it works
          </h2>
          <p className="text-muted-foreground">
            Choose the pack that works best for your Spanish learning journey
          </p>
        </div>
        {/* End Title */}
        <ToggleGroup
          options={difficultyOptions}
          value={difficulty}
          onChange={(val) => setDifficulty(val as Difficulty)}
        />
        {/* Grid */}
        <div className="mt-6 flex justify-center">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full px-4">
            {/* One-Time Session Card */}
            <Card className="flex flex-col border-2 border-transparent hover:border-orange-300 transition-all duration-300 h-full shadow-sm hover:shadow-md">
              <CardHeader className="text-center pb-4 pt-8 px-6">
                <CardTitle className="text-2xl font-bold text-foreground mb-3">
                  Single Lesson
                </CardTitle>
                <div className="flex items-baseline justify-center gap-2 mb-1">
                  <span className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                    $10
                  </span>
                </div>
                <CardDescription className="text-base text-muted-foreground">
                  per session
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-6 pb-6">
                <p className="text-center text-muted-foreground mb-8 text-base">
                  Perfect to try Crosstalk or occasional practice
                </p>
                <ul className="space-y-4 text-base">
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
              <CardFooter className="mt-auto px-6 pb-8 pt-0">
                {linkMap[difficulty] && (
                  <a
                    href={linkMap[difficulty].singlebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      size="lg"
                      className="w-full h-12 text-base font-medium transition-all duration-300 hover:shadow-lg hover:shadow-orange-200 border-amber-400 text-amber-700 hover:bg-amber-50"
                      variant={"outline"}
                    >
                      Book Session
                    </Button>
                  </a>
                )}
              </CardFooter>
            </Card>

            {/* Monthly Subscription Card */}
            <Card className="relative flex flex-col border-2 border-orange-300 bg-gradient-to-b from-amber-50 to-white overflow-hidden h-full shadow-md hover:shadow-lg transition-shadow duration-300">
              {/* Popular Badge */}
              <div className="absolute top-4 right-4">
                <Badge className="uppercase text-xs font-bold tracking-wide py-1 px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-sm">
                  Most Popular
                </Badge>
              </div>

              <CardHeader className="text-center pb-4 pt-10 px-6 relative z-10">
                <CardTitle className="text-2xl font-bold text-foreground mb-3">
                  4-Session Pack
                </CardTitle>
                <div className="flex items-baseline justify-center gap-2 mb-1">
                  <span className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                    $30
                  </span>
                </div>
                <CardDescription className="text-base text-muted-foreground">
                  per month (save 25%)
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-6 pb-6 relative z-10">
                <p className="text-center text-muted-foreground mb-8 text-base">
                  Weekly sessions to build real Spanish comprehension
                </p>
                <ul className="space-y-4 text-base">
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
              <CardFooter className="mt-auto px-6 pb-8 pt-0 relative z-10">
                {linkMap[difficulty] && (
                  <a
                    href={linkMap[difficulty].packbook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      size="lg"
                      className="w-full h-12 text-base font-medium bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-300/50 text-white"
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
