import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const GroupTable = () => {
  return (
    <div className="max-w-7xl mx-auto px-2 py-20 min-h-[40vh] flex items-center">
      <div className="flex flex-col md:flex-row gap-x-4 w-full min-h-[40vh]">
        {/* Columna Izquierda - Problema */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-50 to-white p-4 flex flex-col justify-center rounded-3xl shadow-xl border transition-transform duration-300 group hover:scale-105 hover:shadow-2xl cursor-default ">
          <Card className="border-0 shadow-none bg-transparent">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <span className="bg-blue-100 p-2 rounded-full">🎯</span>
                <span>What problem does this solve?</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pl-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-blue-200 text-2xl mt-1 flex-shrink-0">
                  🚀
                </span>
                <p className="text-justify">
                  {
                    "Finding good Crosstalk partners is hard. Most people don't know what Crosstalk is—or they quit quickly."
                  }
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-purple-200 text-2xl mt-1 flex-shrink-0">
                  💬
                </span>
                <p className="text-justify">
                  {
                    "Here, you don't have to explain anything. We've created this space for people who already know that listening first is the key to fluency."
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Divisor decorativo (solo en desktop) */}
        <Separator
          orientation="vertical"
          className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent"
        />

        {/* Columna Derecha - Solución */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-green-50 to-white p-4 flex flex-col justify-center rounded-3xl shadow-xl border transition-transform duration-300 group hover:scale-105 hover:shadow-2xl cursor-default">
          <Card className="border-0 shadow-none bg-transparent">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <span className="bg-green-100 p-2 rounded-full">⚡</span>
                <span>Why is this group different?</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pl-4">
              {[
                {
                  text: "Surprise topics each week, designed to keep you engaged.",
                  icon: "🎉",
                  color: "bg-pink-200",
                },
                {
                  text: "Sometimes we invite native Spanish speakers as guests.",
                  icon: "🌟",
                  color: "bg-yellow-200",
                },
                {
                  text: "We speak in slow, clear Spanish with lots of visual support. You can ask questions in English anytime.",
                  icon: "🧑‍🏫",
                  color: "bg-blue-200",
                },
                {
                  text: "No more struggling alone or with random language exchanges. Everything's ready for you.",
                  icon: "🏆",
                  color: "bg-green-200",
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span
                    className={`inline-flex items-center justify-center h-10 w-10 rounded-full ${item.color} text-2xl mt-1 flex-shrink-0`}
                  >
                    {item.icon}
                  </span>
                  <p className="text-justify">{item.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GroupTable;
