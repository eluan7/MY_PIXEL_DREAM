export function ProductivitySection() {
  const features = [
    {
      title: "Keyboard shortcuts",
      description: "Work efficiently with instant access to common actions."
    },
    {
      title: "Team Planner",
      description: "Keep track of the bigger picture by viewing all individual tasks in one centralized team calendar."
    },
    {
      title: "Notifications",
      description: "Keep up to date with any changes by receiving instant notifications."
    },
    {
      title: "Time-blocking",
      description: "Transform daily tasks into structured time blocks for focused productivity."
    }
  ]

  return (
    <section className="relative py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Unmatched productivity
          </h2>
          <p className="text-xl text-gray-600">
            Huly is a process, project, time, and knowledge management platform that provides
            amazing collaboration opportunities for developers and product teams alike.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 h-full">
                {/* Feature icon placeholder */}
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4 flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded opacity-80"></div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature showcase images */}
        <div className="grid lg:grid-cols-2 gap-8 mt-16 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl"></div>
            <div className="relative">
              <h4 className="text-lg font-semibold mb-2">Keyboard shortcuts.</h4>
              <p className="text-gray-300 text-sm mb-6">
                Work efficiently with instant access to common actions.
              </p>

              {/* Mock keyboard shortcuts interface */}
              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Mark Task as Done</span>
                    <div className="flex space-x-1">
                      <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">⌘</kbd>
                      <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">Enter</kbd>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Create to-Taskdoc View</span>
                    <div className="flex space-x-1">
                      <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">⌘</kbd>
                      <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">K</kbd>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-xl"></div>
            <div className="relative">
              <h4 className="text-lg font-semibold mb-2">Team Planner.</h4>
              <p className="text-gray-300 text-sm mb-6">
                Keep track of the bigger picture by viewing all individual tasks in one centralized team calendar.
              </p>

              {/* Mock calendar interface */}
              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                <div className="grid grid-cols-7 gap-1 text-xs">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-center text-gray-400 py-1">{day}</div>
                  ))}
                  {Array.from({length: 14}, (_, i) => (
                    <div key={i} className={`text-center py-2 ${i === 7 ? 'bg-blue-600/50 rounded' : ''}`}>
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
