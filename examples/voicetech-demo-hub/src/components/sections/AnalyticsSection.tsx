import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Volume2,
  Mic,
  Globe,
  Calendar,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";

const usageData = [
  { name: "Mon", calls: 4000, users: 2400, duration: 240 },
  { name: "Tue", calls: 3000, users: 1398, duration: 221 },
  { name: "Wed", calls: 2000, users: 9800, duration: 290 },
  { name: "Thu", calls: 2780, users: 3908, duration: 200 },
  { name: "Fri", calls: 1890, users: 4800, duration: 181 },
  { name: "Sat", calls: 2390, users: 3800, duration: 250 },
  { name: "Sun", calls: 3490, users: 4300, duration: 210 },
];

const voiceModelData = [
  { name: "English (US)", value: 35, color: "#0ea5e9" },
  { name: "English (UK)", value: 25, color: "#3b82f6" },
  { name: "Spanish", value: 15, color: "#8b5cf6" },
  { name: "French", value: 12, color: "#ec4899" },
  { name: "German", value: 8, color: "#f59e0b" },
  { name: "Others", value: 5, color: "#6b7280" },
];

const performanceMetrics = [
  { title: "Average Response Time", value: "248ms", change: -12, icon: Clock },
  { title: "Success Rate", value: "99.7%", change: 0.3, icon: TrendingUp },
  { title: "Active Voice Models", value: "47", change: 8, icon: Mic },
  { title: "Global Requests", value: "2.4M", change: 15, icon: Globe },
];

const realtimeData = [
  { time: "10:00", requests: 120 },
  { time: "10:05", requests: 145 },
  { time: "10:10", requests: 132 },
  { time: "10:15", requests: 167 },
  { time: "10:20", requests: 198 },
  { time: "10:25", requests: 176 },
  { time: "10:30", requests: 189 },
  { time: "10:35", requests: 203 },
];

export function AnalyticsSection() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gradient">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-muted-foreground mt-2">
            Monitor your voice technology usage and performance
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 days
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const isPositive = metric.change > 0;
          return (
            <Card key={index} className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {metric.title}
                    </p>
                    <p className="text-2xl font-bold mt-1">{metric.value}</p>
                    <div className="flex items-center mt-2">
                      {isPositive ? (
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                      )}
                      <span
                        className={`text-xs ${isPositive ? "text-green-600" : "text-red-600"}`}
                      >
                        {isPositive ? "+" : ""}
                        {metric.change}%
                      </span>
                    </div>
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

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Usage Trends
            </CardTitle>
            <CardDescription>
              API calls and user activity over the past week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="calls"
                  stackId="1"
                  stroke="#0ea5e9"
                  fill="#0ea5e9"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  stackId="2"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Voice Model Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Volume2 className="h-5 w-5 mr-2" />
              Voice Models
            </CardTitle>
            <CardDescription>
              Distribution by language and region
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={voiceModelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {voiceModelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={value => [`${value}%`, "Usage"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {voiceModelData.slice(0, 3).map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center">
                    <div
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Real-time Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Real-time Activity
            </CardTitle>
            <CardDescription>Live request monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={realtimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="requests"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={{ fill: "#0ea5e9", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-between mt-4 text-sm">
              <span className="text-muted-foreground">Current RPS</span>
              <span className="font-bold text-lg">203</span>
            </div>
          </CardContent>
        </Card>

        {/* Error Rates */}
        <Card>
          <CardHeader>
            <CardTitle>Error Analysis</CardTitle>
            <CardDescription>System reliability metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Success Rate</span>
                <span className="font-bold text-green-600">99.7%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: "99.7%" }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Rate Limit Errors</span>
                <span className="font-bold text-yellow-600">0.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-600 h-2 rounded-full"
                  style={{ width: "0.2%" }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">System Errors</span>
                <span className="font-bold text-red-600">0.1%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-600 h-2 rounded-full"
                  style={{ width: "0.1%" }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Features */}
        <Card>
          <CardHeader>
            <CardTitle>Most Used Features</CardTitle>
            <CardDescription>Popular API endpoints</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Text-to-Speech", usage: 45, requests: "1.2M" },
                { name: "Voice Conversion", usage: 30, requests: "800K" },
                { name: "Sound Effects", usage: 15, requests: "400K" },
                { name: "Dubbing", usage: 10, requests: "267K" },
              ].map((feature, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{feature.name}</span>
                    <span className="text-muted-foreground">
                      {feature.requests}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${feature.usage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Geographic Distribution</CardTitle>
            <CardDescription>Requests by region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { region: "North America", percentage: 45, requests: "1.1M" },
                { region: "Europe", percentage: 30, requests: "720K" },
                { region: "Asia Pacific", percentage: 20, requests: "480K" },
                { region: "Others", percentage: 5, requests: "120K" },
              ].map((region, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 bg-primary rounded"
                      style={{ opacity: 1 - index * 0.2 }}
                    />
                    <span className="text-sm font-medium">{region.region}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold">
                      {region.percentage}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {region.requests}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
            <CardDescription>System performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="duration" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
