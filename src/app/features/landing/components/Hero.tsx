import { Card, CardContent } from "@/components/ui/card";
import { FiMessageCircle, FiAward } from "react-icons/fi";
import Image from "next/image";
import "@/app/styles/Hero.style.css";

export default function Hero() {
  return (
    <>
      <section className="relative min-h-[60vh] bg-gradient-to-br from-orange-50/30 via-background to-teal-50/30 overflow-hidden flex items-center justify-center pt-30 pb-16">
        {/* Fondo decorativo */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-16 left-10 w-56 h-56 bg-gradient-to-br from-primary-200/20 to-primary-300/10 rounded-full blur-3xl" />
          <div className="absolute bottom-16 right-10 w-72 h-72 bg-gradient-to-tl from-secondary-200/20 to-secondary-300/10 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* IZQUIERDA */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1
                  className="text-4xl lg:text-6xl font-thin text-gray-900 leading-tight"
                  style={{
                    textShadow:
                      "0 2px 4px rgba(0,0,0,0.08), 0 4px 16px rgba(255,122,89,0.12)",
                  }}
                >
                  Learn Spanish with{" "}
                  <span
                    className="bg-gradient-to-r from-orange-500 via-green-400 to-blue-500 bg-clip-text text-transparent drop-shadow-xl wiggle"
                    style={{
                      textShadow:
                        "0 1.5px 8px rgba(78,205,196,0.18), 0 4px 16px rgba(255,122,89,0.18)",
                      display: "inline-block",
                    }}
                  >
                    Crosstalk
                  </span>{" "}
                </h1>
                <p
                  className="text-xl lg:text-2xl text-shadow-gray-600 leading-relaxed"
                  style={{ textShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
                >
                  {
                    "Join our Crosstalk groups and start understanding real Spanish with guided, live input—even if you're just starting out."
                  }
                </p>
              </div>
              <Card className="bg-[#FFF7F1] p-1  border-0 shadow-md rounded-2xl">
                <CardContent className="p-7">
                  <div className="flex items-start gap-6">
                    <div className="flex items-center justify-center flex-shrink-0 mt-1">
                      <FiMessageCircle
                        size={45}
                        color="#FF7A59"
                        className="drop-shadow-md"
                      />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold text-gray-900">
                        How NerdySpanish Crosstalk Works:
                      </h2>
                      <p className="text-gray-700 leading-relaxed">
                        <strong style={{ color: "#FF7A59" }}>
                          You speak only in English.
                        </strong>{" "}
                        <strong style={{ color: "#4ECDC4" }}>
                          I speak only in Spanish.
                        </strong>{" "}
                        No pressure to speak Spanish yet—just listen, relax, and
                        enjoy understanding.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            {/* DERECHA */}
            <div className="flex flex-col items-center justify-start min-h-[300px] w-full lg:w-auto mt-8 lg:mt-0">
              <div
                className="relative w-full max-w-[300px] h-96 sm:max-w-[350px] sm:h-[28rem] md:max-w-[400px] md:h-[32rem] lg:max-w-none lg:w-[400px] lg:h-[32rem] rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-end border border-orange-200"
                style={{ background: "#fff" }}
              >
                {/* Imagen de fondo */}
                <Image
                  src="/hero-background.png"
                  alt="Crosstalk chat background"
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, (max-width: 768px) 350px, (max-width: 1024px) 400px, 400px"
                  className="object-cover"
                  style={{ zIndex: 1 }}
                />
                {/* Overlay blanco translúcido */}
                <div className="absolute inset-0 bg-white/70 z-10" />
                {/* Chat simulado */}
                <div className="relative z-20 flex flex-col gap-3 px-3 pb-3 w-full lg:gap-4 lg:px-6 lg:pb-6">
                  {/* Mensaje profesor */}
                  <div className="flex items-end">
                    <div className="bg-[#FFF7F1] text-gray-800 rounded-2xl rounded-bl-md px-4 py-3 max-w-[75%] shadow-md">
                      <p className="text-sm font-medium">
                        ¡Bienvenido! ¿En qué puedo ayudarte hoy?
                      </p>
                      <span className="text-xs text-[#FF7A59] font-semibold">
                        🇪🇸 Teacher
                      </span>
                    </div>
                  </div>
                  {/* Mensaje usuario */}
                  <div className="flex items-end justify-end">
                    <div className="bg-[#E3F0FF] text-gray-900 rounded-2xl rounded-br-md px-3 py-2 max-w-[85%] text-xs lg:px-4 lg:py-3 lg:max-w-[75%] lg:text-sm shadow-md">
                      <p className="text-sm font-medium">
                        How do I get to the train station?
                      </p>
                      <span className="text-xs text-[#4ECDC4] font-semibold">
                        🇺🇸 You
                      </span>
                    </div>
                  </div>
                  {/* Mensaje profesor */}
                  <div className="flex items-end">
                    <div className="bg-[#FFF7F1] text-gray-800 rounded-2xl rounded-bl-md px-4 py-3 max-w-[75%] shadow-md">
                      <p className="text-sm font-medium">
                        Para llegar a la estación de tren, sigue esta calle y
                        gira a la derecha.
                      </p>
                      <span className="text-xs text-[#FF7A59] font-semibold">
                        🇪🇸 Teacher
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Badge 100% Comprehensible debajo de la imagen de chat */}
              <div className="flex justify-center mt-4 w-full lg:mt-6">
                <div className="flex items-center gap-3 bg-green-100 shadow-lg rounded-full px-5 py-3 border-5 border-teal-100">
                  <span className="text-green-500">
                    <FiAward size={32} color="#4ECDC4" />
                  </span>
                  <span className="text-xl font-bold text-teal-600">100%</span>
                  <span className="text-base text-gray-600 font-semibold">
                    Comprehensible
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
