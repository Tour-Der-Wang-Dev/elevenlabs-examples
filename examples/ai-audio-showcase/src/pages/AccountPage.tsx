import { User, Key, CreditCard, Bell, Shield, Crown } from "lucide-react";

export function AccountPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-slate-900">
          Account Settings
        </h1>
        <p className="text-slate-600 mt-2">
          Manage your profile and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="card">
            <div className="card-body text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                John Doe
              </h3>
              <p className="text-slate-600 mb-4">john.doe@example.com</p>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                  Free Plan
                </span>
              </div>
              <button className="btn-accent w-full flex items-center justify-center space-x-2">
                <Crown className="h-4 w-4" />
                <span>Upgrade to Premium</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="card-header">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-primary-600" />
                <h3 className="font-semibold text-slate-900">
                  Profile Information
                </h3>
              </div>
            </div>
            <div className="card-body space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    First Name
                  </label>
                  <input type="text" className="input" defaultValue="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Last Name
                  </label>
                  <input type="text" className="input" defaultValue="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="input"
                  defaultValue="john.doe@example.com"
                />
              </div>
              <button className="btn-primary">Save Changes</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="flex items-center space-x-2">
                <Key className="h-5 w-5 text-primary-600" />
                <h3 className="font-semibold text-slate-900">API Keys</h3>
              </div>
            </div>
            <div className="card-body">
              <p className="text-slate-600 mb-4">
                Manage your API keys for accessing the ElevenLabs platform.
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-900">Production Key</p>
                    <p className="text-sm text-slate-600">
                      el_***************************
                    </p>
                  </div>
                  <button className="btn-secondary text-sm">Regenerate</button>
                </div>
                <button className="btn-primary">Create New Key</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <div className="card-header">
                <div className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-primary-600" />
                  <h3 className="font-semibold text-slate-900">
                    Notifications
                  </h3>
                </div>
              </div>
              <div className="card-body space-y-3">
                {[
                  { label: "Email notifications", checked: true },
                  { label: "Usage alerts", checked: true },
                  { label: "Product updates", checked: false },
                ].map(setting => (
                  <label key={setting.label} className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={setting.checked}
                      className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="ml-3 text-sm text-slate-700">
                      {setting.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-primary-600" />
                  <h3 className="font-semibold text-slate-900">Security</h3>
                </div>
              </div>
              <div className="card-body space-y-3">
                <button className="btn-secondary w-full text-left">
                  Change Password
                </button>
                <button className="btn-secondary w-full text-left">
                  Two-Factor Authentication
                </button>
                <button className="btn-secondary w-full text-left">
                  Security Log
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
