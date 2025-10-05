import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/30 to-black"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

      {/* Glowing orb effect */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-full blur-2xl"></div>

      <div className="relative container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Everything App
              <br />
              <span className="text-white">for your teams</span>
            </h1>

            <p className="text-xl text-gray-300 max-w-lg">
              Huly, an open-source platform, serves as an all-in-one replacement of Linear, Jira, Slack, and Notion.
            </p>

            <Button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-8 py-3 text-lg rounded-full">
              SEE IN ACTION →
            </Button>

            {/* Feature tags */}
            <div className="pt-12">
              <p className="text-gray-400 mb-4">Everything you need for productive team work:</p>
              <div className="flex flex-wrap gap-4">
                {[
                  'Team Planner',
                  'Project Management',
                  'Virtual Office',
                  'Chat',
                  'Documents',
                  'Inbox'
                ].map((feature) => (
                  <span key={feature} className="px-4 py-2 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700/50">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right content - Interface preview */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50 overflow-hidden backdrop-blur-sm">
              {/* Mock interface */}
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>

                {/* Interface content */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Tracker</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                      <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">BACKLOG</h4>
                      <div className="space-y-2">
                        <div className="bg-gray-600/50 rounded p-2 text-xs">Task optimization</div>
                        <div className="bg-gray-600/50 rounded p-2 text-xs">UI improvements</div>
                      </div>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">TODO</h4>
                      <div className="space-y-2">
                        <div className="bg-blue-600/50 rounded p-2 text-xs">Sales planning</div>
                        <div className="bg-green-600/50 rounded p-2 text-xs">Marketing strategy</div>
                      </div>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">IN PROGRESS</h4>
                      <div className="space-y-2">
                        <div className="bg-orange-600/50 rounded p-2 text-xs">Development</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-75"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
