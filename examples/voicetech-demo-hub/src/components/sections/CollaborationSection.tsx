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
  Users,
  MessageSquare,
  Share2,
  GitBranch,
  Clock,
  User,
  Plus,
  Star,
  Eye,
  Download,
  Calendar,
  Hash,
  Search,
  Filter,
  Video,
  FileText,
  Headphones,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";

const projects = [
  {
    id: "podcast-ai",
    title: "AI Podcast Generator",
    description:
      "Collaborative project to create an AI-powered podcast generation tool with multiple voice actors",
    category: "AI",
    collaborators: 8,
    discussions: 23,
    stars: 156,
    views: 2400,
    lastActivity: "2 hours ago",
    author: "Sarah Chen",
    status: "active",
    tags: ["podcast", "ai", "collaboration"],
    progress: 75,
  },
  {
    id: "multilingual-dubbing",
    title: "Open Source Dubbing Engine",
    description:
      "Community-driven dubbing engine supporting 50+ languages with voice matching technology",
    category: "Dubbing",
    collaborators: 15,
    discussions: 45,
    stars: 289,
    views: 5600,
    lastActivity: "1 hour ago",
    author: "Alex Rodriguez",
    status: "active",
    tags: ["dubbing", "open-source", "multilingual"],
    progress: 60,
  },
  {
    id: "voice-effects-library",
    title: "Community Voice Effects",
    description:
      "Shared library of voice effects and filters created by the community",
    category: "Effects",
    collaborators: 24,
    discussions: 67,
    stars: 423,
    views: 8900,
    lastActivity: "30 minutes ago",
    author: "VoiceTech Community",
    status: "active",
    tags: ["effects", "library", "community"],
    progress: 85,
  },
  {
    id: "accessibility-tools",
    title: "Accessibility Voice Tools",
    description:
      "Voice tools designed to improve accessibility for users with disabilities",
    category: "Accessibility",
    collaborators: 12,
    discussions: 31,
    stars: 178,
    views: 3200,
    lastActivity: "4 hours ago",
    author: "Maria Santos",
    status: "seeking-help",
    tags: ["accessibility", "tools", "community"],
    progress: 40,
  },
];

const discussions = [
  {
    id: "best-practices",
    title: "Best Practices for Voice Model Training",
    author: "Dr. Emily Watson",
    replies: 34,
    views: 1250,
    category: "AI Training",
    lastReply: "1 hour ago",
    pinned: true,
    tags: ["training", "best-practices", "ai"],
  },
  {
    id: "performance-optimization",
    title: "Performance Optimization Tips for Real-time Voice Processing",
    author: "David Kim",
    replies: 28,
    views: 890,
    category: "Performance",
    lastReply: "3 hours ago",
    pinned: false,
    tags: ["performance", "real-time", "optimization"],
  },
  {
    id: "api-integration",
    title: "API Integration Challenges and Solutions",
    author: "Lisa Park",
    replies: 42,
    views: 1560,
    category: "Development",
    lastReply: "2 hours ago",
    pinned: false,
    tags: ["api", "integration", "development"],
  },
];

const upcomingEvents = [
  {
    id: "voice-tech-meetup",
    title: "Voice Technology Meetup",
    date: "2024-02-15",
    time: "7:00 PM EST",
    type: "Online",
    attendees: 156,
    description: "Monthly meetup to discuss latest voice technology trends",
  },
  {
    id: "ai-workshop",
    title: "AI Voice Model Training Workshop",
    date: "2024-02-20",
    time: "2:00 PM EST",
    type: "Hybrid",
    attendees: 89,
    description: "Hands-on workshop for training custom voice models",
  },
];

export function CollaborationSection() {
  const [activeTab, setActiveTab] = useState("projects");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "projects", label: "Projects", icon: GitBranch },
    { id: "discussions", label: "Discussions", icon: MessageSquare },
    { id: "events", label: "Events", icon: Calendar },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">Collaboration Hub</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Connect with developers, share projects, and build the future of voice
          technology together
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Projects", value: 47, icon: GitBranch },
          { label: "Community Members", value: 1234, icon: Users },
          { label: "Discussions", value: 289, icon: MessageSquare },
          { label: "Contributions", value: 567, icon: Star },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <Icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="text-2xl font-bold">{formatNumber(stat.value)}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center space-x-2"
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </Button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-background"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create New
        </Button>
      </div>

      {/* Content based on active tab */}
      {activeTab === "projects" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map(project => (
              <Card key={project.id} className="card-hover cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <CardTitle className="text-lg">
                          {project.title}
                        </CardTitle>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            project.status === "active"
                              ? "bg-green-100 text-green-800"
                              : project.status === "seeking-help"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {project.status.replace("-", " ")}
                        </span>
                      </div>
                      <CardDescription>{project.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{project.collaborators}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare className="h-3 w-3" />
                        <span>{project.discussions}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>{project.stars}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-3 w-3" />
                        <span>{formatNumber(project.views)}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{project.lastActivity}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-muted px-2 py-1 rounded-md flex items-center"
                      >
                        <Hash className="h-2 w-2 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Author and Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm">
                      <User className="h-3 w-3" />
                      <span>{project.author}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Share2 className="h-3 w-3" />
                      </Button>
                      <Button size="sm">Join Project</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "discussions" && (
        <div className="space-y-6">
          <div className="space-y-4">
            {discussions.map(discussion => (
              <Card key={discussion.id} className="card-hover cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center space-x-2">
                        {discussion.pinned && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            Pinned
                          </span>
                        )}
                        <h3 className="font-semibold">{discussion.title}</h3>
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span>{discussion.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageSquare className="h-3 w-3" />
                          <span>{discussion.replies} replies</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="h-3 w-3" />
                          <span>{discussion.views} views</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>Last reply {discussion.lastReply}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {discussion.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="text-xs bg-muted px-2 py-1 rounded-md"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="ml-4">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {discussion.category}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "events" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingEvents.map(event => (
              <Card key={event.id} className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    {event.title}
                  </CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Date & Time</span>
                      <span className="font-medium">
                        {event.date} at {event.time}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Format</span>
                      <div className="flex items-center space-x-1">
                        <Video className="h-3 w-3" />
                        <span className="font-medium">{event.type}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Attendees</span>
                      <span className="font-medium">
                        {event.attendees} registered
                      </span>
                    </div>
                  </div>

                  <Button className="w-full">Register for Event</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Create Event Card */}
          <Card className="border-dashed border-2 border-muted-foreground/25">
            <CardContent className="p-8 text-center space-y-4">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-semibold mb-2">Host Your Own Event</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Share your knowledge and connect with the voice tech community
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Event
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Community Guidelines */}
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Community Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium">Be Respectful</h4>
              <p className="text-muted-foreground">
                Treat all community members with respect and kindness
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Share Knowledge</h4>
              <p className="text-muted-foreground">
                Help others learn and grow by sharing your experiences
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Collaborate</h4>
              <p className="text-muted-foreground">
                Work together to build amazing voice technology solutions
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
