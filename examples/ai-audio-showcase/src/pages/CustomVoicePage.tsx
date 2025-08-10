import { Mic, Upload, Settings, Crown } from "lucide-react";

export function CustomVoicePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-3xl font-display font-bold text-slate-900">
              Custom Voice
            </h1>
            <Crown className="h-6 w-6 text-accent-500" />
          </div>
          <p className="text-slate-600">
            Create and manage your custom voice models
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-accent-50 to-primary-50 border border-accent-200 rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-3">
          <Crown className="h-6 w-6 text-accent-500" />
          <h3 className="font-semibold text-accent-900">Premium Feature</h3>
        </div>
        <p className="text-accent-700 mb-4">
          Custom voice creation is available for premium subscribers. Upgrade to
          unlock this feature.
        </p>
        <button className="btn-accent">Upgrade to Premium</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <div className="card-header">
            <div className="flex items-center space-x-2">
              <Upload className="h-5 w-5 text-primary-600" />
              <h3 className="font-semibold text-slate-900">Voice Training</h3>
            </div>
          </div>
          <div className="card-body">
            <p className="text-slate-600 mb-6">
              Upload audio samples to train your custom voice model.
            </p>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 mb-2">
                Drop audio files here or click to browse
              </p>
              <p className="text-sm text-slate-500">
                Supported formats: MP3, WAV, M4A
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-primary-600" />
              <h3 className="font-semibold text-slate-900">Voice Settings</h3>
            </div>
          </div>
          <div className="card-body space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Voice Name
              </label>
              <input
                type="text"
                className="input"
                placeholder="My Custom Voice"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Tone
              </label>
              <select className="input">
                <option>Professional</option>
                <option>Casual</option>
                <option>Energetic</option>
                <option>Calm</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Pitch Adjustment
              </label>
              <input
                type="range"
                className="w-full"
                min="-50"
                max="50"
                defaultValue="0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
