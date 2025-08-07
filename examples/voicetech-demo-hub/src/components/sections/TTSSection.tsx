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
  Volume2,
  Play,
  Pause,
  Download,
  Settings,
  Waveform,
  Mic,
  Save,
  Share,
  RefreshCw,
  Sliders,
} from "lucide-react";

const voiceOptions = [
  {
    id: "sarah",
    name: "Sarah",
    gender: "Female",
    accent: "US English",
    style: "Professional",
  },
  {
    id: "james",
    name: "James",
    gender: "Male",
    accent: "UK English",
    style: "Conversational",
  },
  {
    id: "maria",
    name: "Maria",
    gender: "Female",
    accent: "Spanish",
    style: "Warm",
  },
  {
    id: "pierre",
    name: "Pierre",
    gender: "Male",
    accent: "French",
    style: "Elegant",
  },
  {
    id: "hans",
    name: "Hans",
    gender: "Male",
    accent: "German",
    style: "Clear",
  },
  {
    id: "yuki",
    name: "Yuki",
    gender: "Female",
    accent: "Japanese",
    style: "Gentle",
  },
];

const presetTexts = [
  "Hello! Welcome to our voice technology platform. This is a sample of our text-to-speech capabilities.",
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.",
  "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole filled with the ends of worms and an oozy smell.",
  "To be or not to be, that is the question. Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune.",
];

export function TTSSection() {
  const [selectedVoice, setSelectedVoice] = useState(voiceOptions[0]);
  const [inputText, setInputText] = useState(presetTexts[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [settings, setSettings] = useState({
    speed: 1.0,
    pitch: 1.0,
    volume: 1.0,
    emphasis: 0.5,
    pauseLength: 0.5,
  });

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // Simulate audio playback
    if (!isPlaying) {
      setTimeout(() => setIsPlaying(false), 3000);
    }
  };

  const handleSettingChange = (setting: string, value: number) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gradient">
          Text-to-Speech Customization
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Create natural-sounding speech with advanced voice customization
          options
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Text Input & Controls */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mic className="h-5 w-5 mr-2" />
              Text Input & Preview
            </CardTitle>
            <CardDescription>
              Enter your text and customize the voice output
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Text Area */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Text to Speech</label>
              <textarea
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                className="w-full h-32 p-3 border rounded-lg resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="Enter the text you want to convert to speech..."
              />
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-muted-foreground">
                  Quick presets:
                </span>
                {presetTexts.map((preset, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setInputText(preset)}
                    className="text-xs"
                  >
                    Sample {index + 1}
                  </Button>
                ))}
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex items-center justify-center space-x-4 p-6 bg-muted/50 rounded-lg">
              <Button
                onClick={handlePlayPause}
                size="lg"
                variant={isPlaying ? "outline" : "default"}
                className="h-12 w-12 rounded-full"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
              </Button>

              {/* Waveform Visualization */}
              <div className="flex-1 h-12 bg-background rounded-lg flex items-center justify-center">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 bg-primary rounded-full transition-all duration-200 ${
                        isPlaying ? "animate-pulse" : ""
                      }`}
                      style={{
                        height: `${Math.random() * 20 + 10}px`,
                        animationDelay: `${i * 100}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center">
                  <Sliders className="h-4 w-4 mr-2" />
                  Voice Parameters
                </h3>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    key: "speed",
                    label: "Speed",
                    min: 0.5,
                    max: 2.0,
                    step: 0.1,
                    unit: "x",
                  },
                  {
                    key: "pitch",
                    label: "Pitch",
                    min: 0.5,
                    max: 2.0,
                    step: 0.1,
                    unit: "x",
                  },
                  {
                    key: "volume",
                    label: "Volume",
                    min: 0.1,
                    max: 1.5,
                    step: 0.1,
                    unit: "",
                  },
                  {
                    key: "emphasis",
                    label: "Emphasis",
                    min: 0.0,
                    max: 1.0,
                    step: 0.1,
                    unit: "",
                  },
                ].map(param => (
                  <div key={param.key} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">
                        {param.label}
                      </label>
                      <span className="text-sm text-muted-foreground">
                        {settings[param.key as keyof typeof settings]}
                        {param.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={param.min}
                      max={param.max}
                      step={param.step}
                      value={settings[param.key as keyof typeof settings]}
                      onChange={e =>
                        handleSettingChange(
                          param.key,
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Voice Selection */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Volume2 className="h-5 w-5 mr-2" />
                Voice Selection
              </CardTitle>
              <CardDescription>
                Choose from our collection of AI voices
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {voiceOptions.map(voice => (
                <div
                  key={voice.id}
                  onClick={() => setSelectedVoice(voice)}
                  className={`p-3 border rounded-lg cursor-pointer transition-all ${
                    selectedVoice.id === voice.id
                      ? "border-primary bg-primary/5"
                      : "border-muted hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{voice.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {voice.gender} • {voice.accent}
                      </p>
                      <p className="text-xs text-primary">{voice.style}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={e => {
                        e.stopPropagation();
                        // Play voice sample
                      }}
                    >
                      <Play className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="h-4 w-4 mr-2" />
                Advanced Settings
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Waveform className="h-4 w-4 mr-2" />
                Voice Training
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Characters processed</span>
                <span className="font-bold">12,456</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Audio generated</span>
                <span className="font-bold">4.2 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">API calls today</span>
                <span className="font-bold">156</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                65% of monthly quota used
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* API Integration */}
      <Card>
        <CardHeader>
          <CardTitle>API Integration</CardTitle>
          <CardDescription>
            Integrate text-to-speech into your applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Sample Code</h4>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                <pre className="text-green-600">{`// JavaScript Example
const response = await fetch('/api/tts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    text: "${inputText.slice(0, 50)}...",
    voice: "${selectedVoice.id}",
    speed: ${settings.speed},
    pitch: ${settings.pitch}
  })
});

const audioBlob = await response.blob();`}</pre>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Configuration</h4>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                <pre>{`{
  "voice_id": "${selectedVoice.id}",
  "model_id": "eleven_multilingual_v2",
  "voice_settings": {
    "stability": 0.5,
    "similarity_boost": 0.8,
    "style": ${settings.emphasis},
    "use_speaker_boost": true
  }
}`}</pre>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
