import { CTASection } from "@/components/cta-section";
import { ChaosGenerator } from "@/components/chaos-generator";
import { FeatureShowcase } from "@/components/feature-showcase";
import { NavBar } from "@/components/nav-bar";
import { SiteFooter } from "@/components/footer";
import { WorkflowSection } from "@/components/workflow-section";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-12 pt-12 sm:px-8 lg:px-12">
      <NavBar />
      <main className="flex flex-col gap-16">
        <ChaosGenerator />
        <div id="features">
          <FeatureShowcase />
        </div>
        <div id="workflow">
          <WorkflowSection />
        </div>
        <div id="cta">
          <CTASection />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
