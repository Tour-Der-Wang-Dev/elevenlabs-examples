import { FolderOpen, Plus, Filter, Grid, List } from "lucide-react";

export function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">
            Projects
          </h1>
          <p className="text-slate-600 mt-2">
            Manage your audio projects and demos
          </p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>New Project</span>
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50">
            <Grid className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50">
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card group hover:scale-105">
            <div className="card-body">
              <div className="flex items-center justify-between mb-4">
                <FolderOpen className="h-8 w-8 text-primary-600" />
                <span className="text-xs text-slate-500">2 days ago</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Project {i + 1}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Sample project description
              </p>
              <div className="flex items-center justify-between">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                  Complete
                </span>
                <span className="text-sm text-slate-500">3 files</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
