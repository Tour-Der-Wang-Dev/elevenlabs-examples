import { Play, Mic, AudioWaveform, Zap, Users, Shield } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Mic,
    title: "Text-to-Speech",
    description:
      "Convert any text into natural, human-like speech with our advanced AI voices.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: AudioWaveform,
    title: "Voice Cloning",
    description:
      "Create custom voice models that sound exactly like you or your brand.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Real-time Processing",
    description:
      "Get instant audio generation with low latency for live applications.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together on audio projects with advanced sharing and permissions.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-level security with encryption and compliance for sensitive content.",
    color: "from-red-500 to-rose-500",
  },
];

const demoProjects = [
  {
    id: 1,
    title: "Podcast Introduction",
    description:
      "Professional podcast intro with custom voice and background music.",
    duration: "0:15",
    category: "Podcast",
    audio: "/demo/podcast-intro.mp3",
  },
  {
    id: 2,
    title: "Product Demo Narration",
    description:
      "Clear, engaging narration for product demonstrations and tutorials.",
    duration: "1:23",
    category: "Commercial",
    audio: "/demo/product-demo.mp3",
  },
  {
    id: 3,
    title: "Audiobook Sample",
    description: "Expressive audiobook narration with character voices.",
    duration: "2:45",
    category: "Audiobook",
    audio: "/demo/audiobook-sample.mp3",
  },
];

export function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 bg-mesh">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-gradient mb-6">
            AI Audio Platform
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform text into lifelike speech, create custom voices, and build
            immersive audio experiences with the most advanced AI audio
            technology available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Start Creating
            </button>
            <button className="btn-secondary text-lg px-8 py-4 flex items-center justify-center space-x-2">
              <Play className="h-5 w-5" />
              <span>Watch Demo</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to create professional audio content at scale.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group hover:scale-105"
            >
              <div className="card-body text-center">
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Demo Projects */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">
            Featured Demos
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Listen to examples of what you can create with our platform.
          </p>
        </div>

        <div className="project-grid">
          {demoProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group hover:scale-105"
            >
              <div className="card-body">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {project.description}
                    </p>
                  </div>
                  <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-xs font-medium">
                    {project.category}
                  </span>
                </div>

                <div className="audio-player">
                  <div className="flex items-center justify-between">
                    <button className="btn-primary p-3 rounded-full">
                      <Play className="h-5 w-5" />
                    </button>

                    <div className="audio-waveform flex-1 mx-4">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className="audio-bar"
                          style={{
                            height: `${Math.random() * 16 + 8}px`,
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>

                    <span className="text-sm font-medium text-primary-700">
                      {project.duration}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-12 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-display font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of creators using our platform to build amazing audio
            experiences.
          </p>
          <button className="bg-white text-primary-600 hover:bg-slate-50 font-semibold py-4 px-8 rounded-lg text-lg transition-colors">
            Create Your First Project
          </button>
        </motion.div>
      </section>
    </div>
  );
}
