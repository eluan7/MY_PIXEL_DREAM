export function GitHubSyncSection() {
  const features = [
    {
      icon: "↔️",
      title: "Two-way synchronization",
      description: "Integrate your task tracker with GitHub to sync changes instantly."
    },
    {
      icon: "🔒",
      title: "Private tasks",
      description: "Integration and management of multiple data repositories effectively."
    },
    {
      icon: "📁",
      title: "Multiple repositories",
      description: "Organize multiple projects for more effective planning and collaboration."
    },
    {
      icon: "🎯",
      title: "Milestone migration",
      description: "Seamless migration of key project milestones between repositories."
    },
    {
      icon: "📈",
      title: "Track progress",
      description: "Keep track of GitHub contributions and changes within your workspace."
    },
    {
      icon: "🔍",
      title: "Advanced filtering",
      description: "Precise project data search with advanced filtering capabilities."
    }
  ]

  return (
    <section className="relative py-20 bg-black text-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/20 to-black"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-full blur-3xl"></div>

      <div className="relative container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Sync with GitHub.
            <br />
            <span className="text-white">Both ways.</span>
          </h2>
          <p className="text-xl text-gray-300">
            Manage your tasks efficiently with Huly's bidirectional GitHub synchronization.
            Use Huly as an advanced front-end for GitHub Issues and GitHub Projects.
          </p>
        </div>

        {/* GitHub interface mockup */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50 overflow-hidden backdrop-blur-sm">
            {/* GitHub header */}
            <div className="bg-gray-900/80 p-4 border-b border-gray-700/50">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span className="font-semibold">some-project</span>
                  <span className="text-gray-400">/</span>
                  <span className="font-semibold">database-api</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>Type / to search</span>
                </div>
              </div>

              {/* GitHub tabs */}
              <div className="flex items-center space-x-6 mt-4 text-sm">
                <span className="text-white border-b-2 border-orange-500 pb-2">Code</span>
                <span className="text-gray-400 hover:text-white cursor-pointer">Issues <span className="bg-gray-700 px-2 py-1 rounded-full text-xs">146</span></span>
                <span className="text-gray-400 hover:text-white cursor-pointer">Pull requests <span className="bg-gray-700 px-2 py-1 rounded-full text-xs">31</span></span>
                <span className="text-gray-400 hover:text-white cursor-pointer">Actions</span>
                <span className="text-gray-400 hover:text-white cursor-pointer">Wiki</span>
                <span className="text-gray-400 hover:text-white cursor-pointer">Security</span>
                <span className="text-gray-400 hover:text-white cursor-pointer">Insights</span>
              </div>
            </div>

            {/* Issues list */}
            <div className="p-6">
              <div className="space-y-3">
                {[
                  { title: "Feature Request: Document analysis", label: "bug", user: "github-copilot", time: "3 hours ago" },
                  { title: "Store markup as ProseMirror JSON instead of HTML", label: "enhancement", user: "github-copilot", time: "5 hours ago" },
                  { title: "Improve inbox grouping", label: "enhancement", user: "github-copilot", time: "1 day ago" },
                  { title: "Storage adapter configuration", label: "enhancement", user: "github-copilot", time: "2 days ago" },
                  { title: "Enforce translation rules for guest plugins", label: "enhancement", user: "github-copilot", time: "3 days ago" }
                ].map((issue, index) => (
                  <div key={index} className="flex items-start space-x-3 py-2 hover:bg-gray-800/30 rounded-lg px-3 transition-colors">
                    <div className="w-4 h-4 border border-green-500 rounded-full mt-1 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className="text-white font-medium hover:text-blue-400 cursor-pointer">
                          {issue.title}
                        </h4>
                        <div className="flex items-center space-x-2 ml-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            issue.label === 'bug' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                            'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          }`}>
                            {issue.label}
                          </span>
                        </div>
                      </div>
                      <div className="text-gray-400 text-sm mt-1">
                        #{100 - index} opened {issue.time} by {issue.user}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
