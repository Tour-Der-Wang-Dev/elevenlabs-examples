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
  Users,
  TrendingUp,
  PlayCircle,
  Settings,
  Star,
  Clock,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface DashboardSectionProps {
  onSectionChange: (section: string) => void;
}

export function DashboardSection({ onSectionChange }: DashboardSectionProps) {
  const stats = [
    {
      label: "Total API Calls",
      value: 1245678,
      change: "+12.5%",
      icon: TrendingUp,
    },
    { label: "Active Users", value: 8734, change: "+8.2%", icon: Users },
    {
      label: "Audio Generated",
      value: 234567,
      change: "+15.3%",
      suffix: "mins",
      icon: Volume2,
    },
    { label: "Languages Supported", value: 29, change: "+3", icon: Languages },
  ];

  const featuredDemos = [
    {
      id: "conversational-ai",
      title: "Conversational AI",
      description: "Real-time voice conversations with advanced AI",
      category: "AI",
      rating: 4.9,
      users: 12500,
      icon: Mic,
      gradient: "from-blue-500 to-purple-600",
    },
    {
      id: "tts-customization",
      title: "Custom TTS Voices",
      description: "Create and customize text-to-speech voices",
      category: "TTS",
      rating: 4.8,
      users: 8900,
      icon: Volume2,
      gradient: "from-green-500 to-teal-600",
    },
    {
      id: "sound-effects",
      title: "Sound Effects Generator",
      description: "Generate custom sound effects with AI",
      category: "SFX",
      rating: 4.7,
      users: 5600,
      icon: Waveform,
      gradient: "from-orange-500 to-red-600",
    },
    {
      id: "dubbing",
      title: "Multilingual Dubbing",
      description: "Dub content in multiple languages instantly",
      category: "Dubbing",
      rating: 4.9,
      users: 3400,
      icon: Languages,
      gradient: "from-purple-500 to-pink-600",
    },
  ];

  const recentActivity = [
    { action: "New voice model trained", time: "2 hours ago", type: "success" },
    { action: "API rate limit increased", time: "4 hours ago", type: "info" },
    {
      action: "New language support added",
      time: "1 day ago",
      type: "success",
    },
    {
      action: "System maintenance completed",
      time: "2 days ago",
      type: "info",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">
          Welcome to VoiceTech Hub
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore cutting-edge audio and voice technologies. Build the future of
          voice-driven applications with our comprehensive platform.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            variant="gradient"
            onClick={() => onSectionChange("demos")}
          >
            <PlayCircle className="h-5 w-5 mr-2" />
            Explore Demos
          </Button>
          <Button size="lg" variant="outline">
            <Settings className="h-5 w-5 mr-2" />
            Get Started
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold">
                      {formatNumber(stat.value)}
                      {stat.suffix || ""}
                    </p>
                    <p className="text-xs text-green-600">{stat.change}</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Featured Demos */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Demos</h2>
          <Button variant="ghost" onClick={() => onSectionChange("demos")}>
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDemos.map(demo => {
            const Icon = demo.icon;
            return (
              <Card key={demo.id} className="card-hover cursor-pointer group">
                <CardContent className="p-6">
                  <div
                    className={`h-12 w-12 rounded-lg bg-gradient-to-r ${demo.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className="font-semibold mb-2">{demo.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {demo.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{demo.rating}</span>
                    </div>
                    <span>{formatNumber(demo.users)} users</span>
                  </div>

                  <Button size="sm" className="w-full mt-4" variant="outline">
                    Try Demo
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates and system notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      activity.type === "success"
                        ? "bg-green-500"
                        : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Mic className="h-4 w-4 mr-2" />
              Create Voice Model
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Waveform className="h-4 w-4 mr-2" />
              Generate Sound Effect
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Languages className="h-4 w-4 mr-2" />
              Start Dubbing Project
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="h-4 w-4 mr-2" />
              Join Collaboration
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
