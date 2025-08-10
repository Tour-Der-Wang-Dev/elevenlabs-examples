import { FileText, ExternalLink, Code, Download } from "lucide-react";

export function DocumentationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-slate-900">
          Documentation
        </h1>
        <p className="text-slate-600 mt-2">
          API guides, examples, and integration resources
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <div className="card-header">
              <h3 className="font-semibold text-slate-900">Quick Links</h3>
            </div>
            <div className="card-body space-y-2">
              <a
                href="#getting-started"
                className="block p-2 rounded hover:bg-slate-50 text-sm"
              >
                Getting Started
              </a>
              <a
                href="#api-reference"
                className="block p-2 rounded hover:bg-slate-50 text-sm"
              >
                API Reference
              </a>
              <a
                href="#examples"
                className="block p-2 rounded hover:bg-slate-50 text-sm"
              >
                Code Examples
              </a>
              <a
                href="#sdks"
                className="block p-2 rounded hover:bg-slate-50 text-sm"
              >
                SDKs & Libraries
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <section id="getting-started" className="card">
            <div className="card-header">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-primary-600" />
                <h3 className="font-semibold text-slate-900">
                  Getting Started
                </h3>
              </div>
            </div>
            <div className="card-body prose prose-slate max-w-none">
              <p>
                Welcome to the ElevenLabs API documentation. Get started by
                obtaining your API key and making your first request.
              </p>
              <div className="bg-slate-100 rounded-lg p-4 my-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    Installation
                  </span>
                  <Code className="h-4 w-4 text-slate-500" />
                </div>
                <code className="text-sm">
                  npm install @elevenlabs/elevenlabs-js
                </code>
              </div>
            </div>
          </section>

          <section id="api-reference" className="card">
            <div className="card-header">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">API Reference</h3>
                <ExternalLink className="h-4 w-4 text-slate-500" />
              </div>
            </div>
            <div className="card-body">
              <p className="text-slate-600 mb-4">
                Complete API documentation with all endpoints, parameters, and
                responses.
              </p>
              <button className="btn-primary">View Full API Docs</button>
            </div>
          </section>

          <section id="examples" className="card">
            <div className="card-header">
              <h3 className="font-semibold text-slate-900">Code Examples</h3>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Text-to-Speech",
                  "Voice Cloning",
                  "Streaming Audio",
                  "Batch Processing",
                ].map(example => (
                  <div
                    key={example}
                    className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50"
                  >
                    <h4 className="font-medium text-slate-900 mb-2">
                      {example}
                    </h4>
                    <p className="text-sm text-slate-600 mb-3">
                      Complete example implementation
                    </p>
                    <div className="flex items-center space-x-2">
                      <button className="btn-secondary text-xs">
                        <Code className="h-3 w-3 mr-1" />
                        View Code
                      </button>
                      <button className="btn-secondary text-xs">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
