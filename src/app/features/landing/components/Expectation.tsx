import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const timelineItems = [
  {
    title: "Natural Understanding",
    description:
      "You'll start understanding real spoken Spanish naturally—no boring grammar lessons.",
    icon: "🎯",
    borderColor: "from-blue-400 to-blue-600",
  },
  {
    title: "Think in Spanish",
    description:
      "Think in Spanish while listening to interesting cultural topics that will keep you engaged.",
    icon: "💭",
    borderColor: "from-purple-400 to-purple-600",
  },
  {
    title: "Steady Progress",
    description:
      "With a 50-minute live session of guided, comprehensible input, you'll experience noticeable progress in your Spanish—far more effective than passive video learning alone.",
    icon: "📈",
    borderColor: "from-teal-400 to-teal-600",
  },
];

const Expectation = () => {
  return (
    <section
      className={`py-16 max-w-4xl mx-auto px-4 ${jakarta.variable} font-sans`}
    >
      <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent p-4">
        What can you expect?
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gradient-to-b from-orange-400 to-red-700 transform -translate-x-1/2"></div>

        <div className="space-y-8">
          {timelineItems.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div
                className={`relative mx-6 md:mx-0 md:w-1/2 group ${
                  index % 2 === 0
                    ? "md:ml-0 md:mr-auto md:pr-16 p-2"
                    : "md:mr-0 md:ml-auto md:pl-16 p-2"
                }`}
              >
                {/* Icon in the wider border */}
                <div
                  className={`absolute -top-4 ${
                    index === 1 ? "right-0" : "left-0"
                  } w-10 h-10 flex items-center justify-center text-3xl z-10`}
                >
                  <div
                    className={`p-2 rounded-full shadow-md bg-white border-2 ${
                      index === 0
                        ? "border-blue-400"
                        : index === 1
                        ? "border-purple-400"
                        : "border-teal-400"
                    }`}
                  >
                    {item.icon}
                  </div>
                </div>

                {/* Card with gradient border */}
                <div
                  className={`relative p-5 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border-[3px] ${
                    index === 0
                      ? "border-blue-100"
                      : index === 1
                      ? "border-purple-100"
                      : "border-teal-100"
                  }`}
                >
                  {/* Gradient border accent */}
                  <div
                    className={`absolute top-0 ${
                      index === 1 ? "right-0" : "left-0"
                    } h-full w-1.5 bg-gradient-to-b ${item.borderColor}`}
                  ></div>

                  <div className="pl-4">
                    <h3
                      className={`text-xl font-semibold mb-2 bg-gradient-to-r ${item.borderColor} bg-clip-text text-transparent text-center`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-justify">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Empty div for spacing on alternating sides */}
              <div className="hidden md:block md:w-5/12"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expectation;
