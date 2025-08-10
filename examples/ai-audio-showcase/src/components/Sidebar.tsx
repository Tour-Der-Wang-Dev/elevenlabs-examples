import { NavLink } from "react-router-dom";
import {
  Home,
  FolderOpen,
  FileText,
  Mic,
  BarChart3,
  Settings,
  X,
  Crown,
  Zap,
} from "lucide-react";
import { clsx } from "clsx";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Projects", href: "/projects", icon: FolderOpen },
  { name: "Documentation", href: "/documentation", icon: FileText },
  { name: "Custom Voice", href: "/custom-voice", icon: Mic, premium: true },
  { name: "Analytics", href: "/analytics", icon: BarChart3, premium: true },
  { name: "Account", href: "/account", icon: Settings },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={clsx(
          "fixed top-0 left-0 z-30 h-full w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 lg:hidden">
          <h2 className="text-lg font-display font-semibold text-slate-900">
            Navigation
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigationItems.map(item => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={() => onClose()}
              className={({ isActive }) =>
                clsx(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group",
                  isActive
                    ? "bg-primary-50 text-primary-700 border border-primary-200"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                )
              }
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="flex-1">{item.name}</span>
              {item.premium && <Crown className="h-4 w-4 text-accent-500" />}
            </NavLink>
          ))}
        </nav>

        {/* Premium upgrade card */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl p-4 text-white">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-5 w-5" />
              <span className="font-semibold">Go Premium</span>
            </div>
            <p className="text-sm opacity-90 mb-3">
              Unlock advanced features like custom voices and detailed
              analytics.
            </p>
            <button className="w-full bg-white text-primary-600 py-2 px-4 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
