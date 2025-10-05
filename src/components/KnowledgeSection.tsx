export function KnowledgeSection() {
  return (
    <section className="relative py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Knowledge at
                  <br />
                  <span className="text-gray-900">Your Fingertips</span>
                </h2>
              </div>

              <div className="space-y-6 text-gray-600">
                <p className="text-lg">
                  Huly offers a wide range of features to create and manage your project
                  documentation. Huly's suite of collaborative editing tools boosts team efficiency.
                </p>

                <p>
                  Documents in Huly can be used for sharing reference materials among team members,
                  collaborating on plans and roadmaps, storing meeting notes and assigning action items.
                </p>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                  <img
                    src="https://ext.same-assets.com/427517240/2599428830.jpeg"
                    alt="Version History"
                    className="w-full rounded-lg mb-4"
                  />
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Version History</h4>
                    <p className="text-sm text-gray-600">Track every edit effortlessly, and never lose a single change.</p>
                  </div>
                </div>

                <p>
                  With live real-time collaboration, remote teams are able to work together to bring
                  a unified vision to life on the page. Tagging users, linking to issues, and assigning
                  action items are just a few of the advanced solutions available within the Huly document editor.
                </p>
              </div>
            </div>

            {/* Right content - Document showcase */}
            <div className="space-y-8">
              {/* Large building image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://ext.same-assets.com/427517240/4055782779.jpeg"
                  alt="Huly Platform Showcase"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">Anything</h3>
                  <p className="text-sm opacity-90">The app for anything</p>
                </div>
              </div>

              {/* Code editor mockup */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="bg-gray-800 px-4 py-3 flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-400 text-sm ml-4">document.ts</span>
                </div>
                <div className="p-4 font-mono text-sm">
                  <div className="space-y-1">
                    <div className="text-purple-400">interface <span className="text-yellow-300">User</span> {`{`}</div>
                    <div className="text-blue-400 ml-4">name: <span className="text-green-400">string</span>;</div>
                    <div className="text-blue-400 ml-4">age: <span className="text-green-400">number</span>;</div>
                    <div className="text-purple-400">{`}`}</div>
                    <div className="mt-4"></div>
                    <div className="text-purple-400">const <span className="text-yellow-300">users</span>: <span className="text-blue-400">User</span>[] = [</div>
                    <div className="text-gray-300 ml-4">{`{`} <span className="text-green-400">name: &quot;Alice&quot;</span>, <span className="text-orange-400">age: 30</span> {`}`},</div>
                    <div className="text-gray-300 ml-4">{`{`} <span className="text-green-400">name: &quot;Bob&quot;</span>, <span className="text-orange-400">age: 25</span> {`}`},</div>
                    <div className="text-purple-400">];</div>
                    <div className="mt-4"></div>
                    <div className="text-purple-400">const <span className="text-yellow-300">findUser</span> = (<span className="text-blue-400">name: string</span>): <span className="text-blue-400">User | undefined</span> {`=>`}</div>
                    <div className="text-gray-300 ml-4"><span className="text-yellow-300">users</span>.<span className="text-blue-400">find</span>((<span className="text-orange-400">user</span>) {`=>`} <span className="text-orange-400">user</span>.<span className="text-blue-400">name</span> === <span className="text-orange-400">name</span>);</div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <p className="text-gray-600">
                  Documents can be enhanced with rich text formatting, images, attachments and code blocks.
                  Use documents to organize team plans, create technical documentation and support your
                  team's progress towards shared goals.
                </p>

                <div className="flex items-center space-x-4">
                  <button className="text-gray-400 hover:text-gray-600">
                    <span className="text-sm">Tap here to continue...</span>
                  </button>
                  <div className="flex space-x-2">
                    <button className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm">
                      +
                    </button>
                    <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom features */}
          <div className="grid md:grid-cols-2 gap-8 mt-20 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Collaborate
              </h3>
              <p className="text-gray-600">
                Enhance teamwork with powerful real-time collaboration features.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Version History
              </h3>
              <p className="text-gray-600">
                Track every edit effortlessly, and never lose a single change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
