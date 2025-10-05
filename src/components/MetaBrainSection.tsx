export function MetaBrainSection() {
  return (
    <section className="relative py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Huly
            <br />
            <span className="text-gray-900">MetaBrain</span>
          </h2>
          <p className="text-xl text-gray-600">
            Connect every element of your workflow to build a dynamic knowledge base.
            Soon, Huly AI will turn it into a powerful asset — a second brain for your team.
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="max-w-6xl mx-auto">
          {/* First row */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Create tasks card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl"></div>
              <div className="relative">
                <h3 className="text-xl font-semibold mb-2">Create tasks.</h3>
                <p className="text-gray-300 mb-6">Schedule your personal events and todos.</p>

                {/* Task interface mockup */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-blue-500 rounded"></div>
                      <span className="text-sm">Initial usability assessment</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-gray-500 rounded"></div>
                      <span className="text-sm text-gray-400">Implement live</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-gray-500 rounded"></div>
                      <span className="text-sm text-gray-400">Onboard team</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan your work card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full blur-xl"></div>
              <div className="relative">
                <h3 className="text-xl font-semibold mb-2">Plan your work.</h3>
                <p className="text-gray-300 mb-6">Visualize your workday in your planner.</p>

                {/* Planner interface mockup */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Discuss detailed project plans outlining tasks</span>
                      <div className="flex space-x-1">
                        <div className="w-6 h-6 bg-gray-600 rounded-full"></div>
                        <div className="w-6 h-6 bg-gray-600 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>Apr • 16</span>
                      <span>10:30</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Second row */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Take notes card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-xl"></div>
              <div className="relative">
                <h3 className="text-lg font-semibold mb-2">Take notes.</h3>
                <p className="text-gray-300 text-sm mb-4">Create documents to keep track of team resources</p>

                {/* Notes interface mockup */}
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400">Aa Text</div>
                    <div className="space-y-1 text-xs">
                      <div>To-do list</div>
                      <div className="text-gray-400">• Onboard new users</div>
                      <div className="text-gray-400">• Set up feedback form</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sync in real time card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-xl"></div>
              <div className="relative">
                <h3 className="text-lg font-semibold mb-2">Sync in real time.</h3>
                <p className="text-gray-300 text-sm mb-4">Connect with your team instantly to monitor progress and track updates.</p>

                {/* Sync interface mockup */}
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 relative">
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      AN
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                    </div>
                    <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                  </div>
                  <div className="absolute bottom-1 right-1">
                    <div className="w-6 h-6 bg-gray-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar widget */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-4 relative">
                  <div className="text-3xl font-bold">08</div>
                  <div className="absolute bottom-2 text-xs text-gray-400">March</div>
                </div>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-lg font-bold">
                  +
                </div>
              </div>
            </div>
          </div>

          {/* Third row */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Chat with team card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full blur-xl"></div>
              <div className="relative">
                <h3 className="text-xl font-semibold mb-2">Chat with team.</h3>
                <p className="text-gray-300 mb-6">Send DM and create group chats.</p>

                {/* Chat interface mockup */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="space-y-3">
                    <div className="text-xs text-gray-400 mb-2">✓ Alice: Their decision is very important</div>
                    <div className="bg-orange-600/20 rounded-lg p-2 text-sm">
                      <div className="font-medium text-orange-300">👨‍💻 Suggest team they agreed just project first</div>
                    </div>
                    <div className="text-xs text-gray-400">Type a message...</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Manage projects card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-xl"></div>
              <div className="relative">
                <h3 className="text-xl font-semibold mb-2">Manage projects.</h3>
                <p className="text-gray-300 mb-6">Customize your workspace to fit the needs of your teams.</p>

                {/* Project management interface mockup */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="space-y-3">
                    <div className="text-sm font-medium text-pink-300">Marketing</div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span>Strategic digital marketing</span>
                        <div className="flex space-x-1">
                          <div className="w-4 h-4 bg-gray-600 rounded-full"></div>
                          <div className="w-4 h-4 bg-gray-600 rounded-full"></div>
                        </div>
                      </div>
                      <div className="text-gray-400">2 milestones</div>
                      <div className="text-gray-400">• General Information</div>
                      <div className="text-gray-400">• Communication</div>
                      <div className="text-gray-400">📝 English</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
