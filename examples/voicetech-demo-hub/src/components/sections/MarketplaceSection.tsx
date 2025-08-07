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
  ShoppingBag,
  Star,
  Download,
  Heart,
  Filter,
  Search,
  Tag,
  User,
  ExternalLink,
  Shield,
  Zap,
  Crown,
  Verified,
  TrendingUp,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";

const categories = [
  { id: "all", label: "All Plugins", count: 47 },
  { id: "voice-effects", label: "Voice Effects", count: 12 },
  { id: "language-packs", label: "Language Packs", count: 8 },
  { id: "integrations", label: "Integrations", count: 15 },
  { id: "analytics", label: "Analytics", count: 7 },
  { id: "utilities", label: "Utilities", count: 5 },
];

const plugins = [
  {
    id: "voice-effects-pro",
    name: "Voice Effects Pro",
    description:
      "Professional voice effects and filters for enhanced audio production",
    category: "voice-effects",
    price: 29.99,
    rating: 4.9,
    reviews: 1247,
    downloads: 15600,
    author: "AudioTech Solutions",
    verified: true,
    featured: true,
    tags: ["effects", "filters", "professional"],
    image: "🎛️",
    plan: "premium",
  },
  {
    id: "multilingual-pack",
    name: "Multilingual Voice Pack",
    description: "Expand your voice library with 25+ languages and dialects",
    category: "language-packs",
    price: 19.99,
    rating: 4.8,
    reviews: 892,
    downloads: 12300,
    author: "Global Voice Co.",
    verified: true,
    featured: true,
    tags: ["languages", "international", "dialects"],
    image: "🌍",
    plan: "premium",
  },
  {
    id: "slack-integration",
    name: "Slack Integration",
    description:
      "Seamlessly integrate voice features into your Slack workspace",
    category: "integrations",
    price: 0,
    rating: 4.7,
    reviews: 543,
    downloads: 8900,
    author: "VoiceTech Hub",
    verified: true,
    featured: false,
    tags: ["slack", "integration", "productivity"],
    image: "💬",
    plan: "free",
  },
  {
    id: "voice-analytics",
    name: "Advanced Voice Analytics",
    description:
      "Deep insights into voice usage patterns and performance metrics",
    category: "analytics",
    price: 39.99,
    rating: 4.9,
    reviews: 324,
    downloads: 5600,
    author: "DataVoice Inc.",
    verified: true,
    featured: true,
    tags: ["analytics", "insights", "performance"],
    image: "📊",
    plan: "premium",
  },
  {
    id: "discord-bot",
    name: "Discord Voice Bot",
    description: "Add voice capabilities to your Discord server",
    category: "integrations",
    price: 0,
    rating: 4.6,
    reviews: 756,
    downloads: 11200,
    author: "Community Developer",
    verified: false,
    featured: false,
    tags: ["discord", "bot", "community"],
    image: "🤖",
    plan: "free",
  },
  {
    id: "voice-cleaner",
    name: "Voice Audio Cleaner",
    description: "Remove noise and enhance voice quality automatically",
    category: "utilities",
    price: 15.99,
    rating: 4.5,
    reviews: 445,
    downloads: 7800,
    author: "CleanAudio Labs",
    verified: true,
    featured: false,
    tags: ["cleanup", "enhancement", "noise-reduction"],
    image: "🧹",
    plan: "basic",
  },
];

export function MarketplaceSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [likedPlugins, setLikedPlugins] = useState<string[]>([]);

  const filteredPlugins = plugins
    .filter(plugin => {
      const matchesCategory =
        selectedCategory === "all" || plugin.category === selectedCategory;
      const matchesSearch =
        plugin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plugin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plugin.tags.some(tag =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "downloads":
          return b.downloads - a.downloads;
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        default:
          return b.featured ? 1 : -1;
      }
    });

  const toggleLike = (pluginId: string) => {
    setLikedPlugins(prev =>
      prev.includes(pluginId)
        ? prev.filter(id => id !== pluginId)
        : [...prev, pluginId]
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">Plugin Marketplace</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover and install plugins to extend your voice technology
          capabilities
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search plugins, developers, or tags..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-background"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="px-3 py-2 border rounded-lg bg-background"
          >
            <option value="featured">Featured</option>
            <option value="rating">Highest Rated</option>
            <option value="downloads">Most Downloaded</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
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

      {/* Featured Plugins Banner */}
      {selectedCategory === "all" && (
        <Card className="bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 mr-2" />
                  Featured This Week
                </h3>
                <p className="text-muted-foreground">
                  Discover the most popular plugins chosen by our community
                </p>
              </div>
              <Button variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Trending
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Plugins Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlugins.map(plugin => (
          <Card
            key={plugin.id}
            className="card-hover group cursor-pointer relative"
          >
            {plugin.featured && (
              <div className="absolute top-3 right-3 z-10">
                <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                  Featured
                </span>
              </div>
            )}

            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="text-4xl">{plugin.image}</div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={e => {
                    e.stopPropagation();
                    toggleLike(plugin.id);
                  }}
                  className="group-hover:opacity-100 opacity-0 transition-opacity"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      likedPlugins.includes(plugin.id)
                        ? "fill-red-500 text-red-500"
                        : "text-muted-foreground"
                    }`}
                  />
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CardTitle className="text-lg">{plugin.name}</CardTitle>
                  {plugin.verified && (
                    <Verified className="h-4 w-4 text-blue-500" />
                  )}
                </div>
                <CardDescription>{plugin.description}</CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Author and Price */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <User className="h-3 w-3" />
                  <span>{plugin.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {plugin.plan === "premium" && (
                    <Crown className="h-4 w-4 text-yellow-500" />
                  )}
                  {plugin.plan === "free" ? (
                    <span className="font-bold text-green-600">Free</span>
                  ) : (
                    <span className="font-bold">${plugin.price}</span>
                  )}
                </div>
              </div>

              {/* Rating and Stats */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>{plugin.rating}</span>
                  <span className="text-muted-foreground">
                    ({plugin.reviews})
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Download className="h-3 w-3" />
                  <span>{formatNumber(plugin.downloads)}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {plugin.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-muted px-2 py-1 rounded-md flex items-center"
                  >
                    <Tag className="h-2 w-2 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button size="sm" className="flex-1">
                  {plugin.price === 0 ? (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Install
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Buy Now
                    </>
                  )}
                </Button>
                <Button size="sm" variant="outline">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredPlugins.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            No plugins found matching your criteria.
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

      {/* Developer Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              For Developers
            </CardTitle>
            <CardDescription>
              Build and publish your own plugins
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-medium">Plugin SDK</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive development tools and documentation
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Star className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium">Revenue Sharing</h4>
                <p className="text-sm text-muted-foreground">
                  Earn 70% revenue on all plugin sales
                </p>
              </div>
            </div>

            <Button className="w-full" variant="outline">
              Start Building
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Developers</CardTitle>
            <CardDescription>Most successful plugin creators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "AudioTech Solutions", plugins: 12, downloads: "45.2K" },
              { name: "Global Voice Co.", plugins: 8, downloads: "38.7K" },
              { name: "DataVoice Inc.", plugins: 6, downloads: "22.1K" },
              { name: "CleanAudio Labs", plugins: 4, downloads: "19.3K" },
            ].map((dev, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold">#{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{dev.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {dev.plugins} plugins • {dev.downloads} downloads
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Follow
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
