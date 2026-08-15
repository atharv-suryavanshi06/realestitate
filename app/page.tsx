import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ProjectsSection } from "@/components/projects-section"
import { EditorialBreak } from "@/components/editorial-break"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { PropertyProvider } from "@/components/property-context"
import { GradientWave } from "@/components/ui/gradient-wave"

export default function Page() {
  return (
    <PropertyProvider>
      <main className="bg-[#eef7ff]">
        <Navigation />
        <Hero />
        <div className="relative overflow-hidden bg-[#eef7ff]">
          <GradientWave
            colors={["#dfeeff", "#edf7ff", "#d8ecff", "#f4fbff", "#dfeeff"]}
            className="opacity-90"
            darkenTop={false}
            isPlaying={true}
            shadowPower={6}
          />
          <ProjectsSection />
        </div>
        <EditorialBreak />
        <ContactSection />
        <Footer />
      </main>
    </PropertyProvider>
  )
}
