"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTAwithLine = () => {
  return (
    <div className="relative mx-auto justify-center max-w-4xl py-12 flex items-center gap-4">
      {/* Línea horizontal a la izquierda del botón */}
      <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-orange-600 to-orange-600 dark:via-cyan-600 dark:to-cyan-600" />
      {/* Botón centrado */}
      <Button
        variant="outline"
        size="lg"
        className="bg-orange-600 hover:bg-orange-700 hover:text-yellow-50 text-white text-xl px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 group z-10"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById("pricing");
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
      >
        or book your next regular session here.
        <ArrowRight className="transition-transform group-hover:translate-x-1" />
      </Button>
      {/* Línea horizontal a la derecha del botón */}
      <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-orange-600 to-orange-600 dark:via-cyan-600 dark:to-cyan-600" />
    </div>
  );
};

export default CTAwithLine;
