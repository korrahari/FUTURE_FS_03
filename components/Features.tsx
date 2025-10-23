export default function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Recommendations",
      description: "Our advanced AI learns your preferences and suggests the perfect drink for your mood and time of day.",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: "⚡",
      title: "Instant Mobile Ordering",
      description: "Order ahead with our smart app. Your drink is ready when you arrive, no waiting required.",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: "🌱",
      title: "100% Sustainable",
      description: "From bean to cup, we're committed to sustainability. Carbon-neutral delivery and eco-friendly packaging.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: "🎨",
      title: "Customization Studio",
      description: "Design your drink with infinite possibilities. Our AI ensures perfect flavor balance every time.",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      icon: "💎",
      title: "Premium Rewards",
      description: "Earn points with every purchase. Unlock exclusive drinks and experiences crafted just for you.",
      gradient: "from-fuchsia-500 to-pink-500"
    },
    {
      icon: "🌍",
      title: "Global Community",
      description: "Connect with coffee lovers worldwide. Share your creations and discover new favorites.",
      gradient: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Future of Coffee is{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              Here
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover what makes Aurora Coffee Co. the most innovative coffee experience in the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-3xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              
              {/* Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
