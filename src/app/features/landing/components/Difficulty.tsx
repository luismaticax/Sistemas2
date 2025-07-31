import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: "🐣",
    title: "Superbeginner",
    description:
      "Understands only very basic words and common objects. Needs lots of visual support.",
    gradient: "from-green-50 to-blue-50",
    color: "text-green-600",
  },
  {
    icon: "🐥",
    title: "Beginner",
    description:
      "Can follow simple sentences about everyday topics (daily routines, food, family).",
    gradient: "from-blue-50 to-purple-50",
    color: "text-blue-600",
  },
  {
    icon: "🐔",
    title: "Intermediate",
    description:
      "Can follow conversations about familiar topics when native speakers speak clearly and slowly.",
    gradient: "from-purple-50 to-pink-50",
    color: "text-purple-600",
  },
];

const Difficulty = () => {
  return (
    <section className="container mx-auto space-y-8 px-4 py-24 md:px-6 2xl:max-w-[1400px]">
      <div className="space-y-4 text-center">
        <h2 className="text-3xl font-bold">Choose your Level</h2>
        <p className="text-muted-foreground mx-auto max-w-2xl">
          Not sure where to start? Select the level that best matches your
          Spanish understanding. This helps us guide the sessions so you feel
          comfortable and understand everything.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className={`group bg-gradient-to-br ${feature.gradient} overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-0`}
          >
            <CardContent className="p-8 space-y-4">
              <div className={`text-5xl ${feature.color} mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Difficulty;
