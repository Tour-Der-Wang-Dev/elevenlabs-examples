import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  Mic,
  Volume2,
  Waveform,
  Languages,
  Brain,
  Headphones,
  PlayCircle,
  Star,
  Filter,
  Search,
  ExternalLink,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";

const categories = [
  { id: "all", label: "All Demos", count: 12 },
  { id: "ai", label: "Conversational AI", count: 3 },
  { id: "tts", label: "Text-to-Speech", count: 4 },
  { id: "sfx", label: "Sound Effects", count: 2 },
  { id: "dubbing", label: "Dubbing", count: 2 },
  { id: "recognition", label: "Voice Recognition", count: 1 },
];

const demos = [
  {
    id: "conversational-ai-basic",
    title: "Basic Conversational AI",
    description: "Simple voice conversations with AI agents",
    category: "ai",
    difficulty: "Beginner",
    rating: 4.8,
    users: 15400,
    duration: "5 min",
    icon: Mic,
    gradient: "from-blue-500 to-purple-600",
    features: [
      "Real-time voice",
      "Natural conversations",
      "Multiple languages",
    ],
    status: "free",
  },
  {
    id: "conversational-ai-advanced",
    title: "Advanced Conversational AI",
    description: "Complex AI conversations with analytics and insights",
    category: "ai",
    difficulty: "Advanced",
    rating: 4.9,
    users: 8900,
    duration: "15 min",
    icon: Brain,
    gradient: "from-purple-500 to-pink-600",
    features: ["Advanced analytics", "Custom personalities", "API integration"],
    status: "premium",
  },
  {
    id: "tts-basic",
    title: "Basic Text-to-Speech",
    description: "Convert text to natural-sounding speech",
    category: "tts",
    difficulty: "Beginner",
    rating: 4.7,
    users: 12300,
    duration: "3 min",
    icon: Volume2,
    gradient: "from-green-500 to-teal-600",
    features: ["Multiple voices", "SSML support", "High quality audio"],
    status: "free",
  },
  {
    id: "tts-custom",
    title: "Custom Voice Creation",
    description: "Create and train your own TTS voices",
    category: "tts",
    difficulty: "Intermediate",
    rating: 4.9,
    users: 6700,
    duration: "20 min",
    icon: Headphones,
    gradient: "from-teal-500 to-green-600",
    features: ["Voice cloning", "Custom training", "API endpoints"],
    status: "premium",
  },
  {
    id: "sound-effects-basic",
    title: "Sound Effects Generator",
    description: "Generate custom sound effects from text descriptions",
    category: "sfx",
    difficulty: "Beginner",
    rating: 4.6,
    users: 9200,
    duration: "8 min",
    icon: Waveform,
    gradient: "from-orange-500 to-red-600",
    features: ["Text-to-SFX", "Custom parameters", "High quality audio"],
    status: "free",
  },
  {
    id: "dubbing-multilingual",
    title: "Multilingual Dubbing",
    description: "Automatic dubbing for multiple languages",
    category: "dubbing",
    difficulty: "Intermediate",
    rating: 4.8,
    users: 5400,
    duration: "12 min",
    icon: Languages,
    gradient: "from-indigo-500 to-purple-600",
    features: ["29 languages", "Voice matching", "Lip sync"],
    status: "premium",
  },
];

export function DemosSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDemos = demos.filter(demo => {
    const matchesCategory =
      selectedCategory === "all" || demo.category === selectedCategory;
    const matchesSearch =
      demo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      demo.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">
          Voice Technology Demos
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore our comprehensive collection of voice and audio technology
          demonstrations
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search demos..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-background"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Advanced Filters
        </Button>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.label} ({category.count})
          </Button>
        ))}
      </div>

      {/* Demos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDemos.map(demo => {
          const Icon = demo.icon;
          return (
            <Card key={demo.id} className="card-hover group cursor-pointer">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div
                    className={`h-12 w-12 rounded-lg bg-gradient-to-r ${demo.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-2">
                    {demo.status === "premium" && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">
                        Premium
                      </span>
                    )}
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{demo.rating}</span>
                    </div>
                  </div>
                </div>

                <CardTitle className="text-lg">{demo.title}</CardTitle>
                <CardDescription>{demo.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{demo.difficulty}</span>
                  <span>{demo.duration}</span>
                  <span>{formatNumber(demo.users)} users</span>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {demo.features.map((feature, index) => (
                      <span
                        key={index}
                        className="text-xs bg-muted px-2 py-1 rounded-md"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1">
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Try Demo
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* No Results */}
      {filteredDemos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No demos found matching your criteria.
          </p>
          <Button
            variant="ghost"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
