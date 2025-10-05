import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { ProductivitySection } from '@/components/ProductivitySection'
import { WorkTogetherSection } from '@/components/WorkTogetherSection'
import { GitHubSyncSection } from '@/components/GitHubSyncSection'
import { MetaBrainSection } from '@/components/MetaBrainSection'
import { KnowledgeSection } from '@/components/KnowledgeSection'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <section id="home">
          <HeroSection />
        </section>
        <section id="features">
          <ProductivitySection />
        </section>
        <section id="collaboration">
          <WorkTogetherSection />
        </section>
        <section id="github">
          <GitHubSyncSection />
        </section>
        <section id="metabrain">
          <MetaBrainSection />
        </section>
        <section id="knowledge">
          <KnowledgeSection />
        </section>
      </main>
      <Footer />
    </div>
  )
}
