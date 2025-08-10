import { BarChart3, TrendingUp, Users, Clock, Crown } from "lucide-react";

export function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-3xl font-display font-bold text-slate-900">
              Analytics
            </h1>
            <Crown className="h-6 w-6 text-accent-500" />
          </div>
          <p className="text-slate-600">Track usage and performance metrics</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-accent-50 to-primary-50 border border-accent-200 rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-3">
          <Crown className="h-6 w-6 text-accent-500" />
          <h3 className="font-semibold text-accent-900">Premium Feature</h3>
        </div>
        <p className="text-accent-700 mb-4">
          Advanced analytics and insights are available for premium subscribers.
        </p>
        <button className="btn-accent">Upgrade to Premium</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: BarChart3,
            label: "API Calls",
            value: "1,234",
            change: "+12%",
          },
          { icon: Users, label: "Active Users", value: "56", change: "+8%" },
          {
            icon: Clock,
            label: "Avg Response Time",
            value: "245ms",
            change: "-3%",
          },
          {
            icon: TrendingUp,
            label: "Success Rate",
            value: "99.2%",
            change: "+0.1%",
          },
        ].map(stat => (
          <div key={stat.label} className="card">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="h-8 w-8 text-primary-600" />
                <span className="text-sm text-green-600 font-medium">
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900 mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-slate-600">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <div className="card-header">
            <h3 className="font-semibold text-slate-900">Usage Over Time</h3>
          </div>
          <div className="card-body">
            <div className="h-64 flex items-center justify-center text-slate-500">
              Chart placeholder - Integration with Chart.js/Recharts
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="font-semibold text-slate-900">Top Projects</h3>
          </div>
          <div className="card-body space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">Project {i + 1}</p>
                  <p className="text-sm text-slate-600">
                    {100 - i * 15} requests
                  </p>
                </div>
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${100 - i * 15}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
