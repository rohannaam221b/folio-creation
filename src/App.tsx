import { CaseStudyHero } from "./components/CaseStudyHero";
import { ProblemStatement } from "./components/ProblemStatement";
import { SolutionApproach } from "./components/SolutionApproach";
import { BeforeAfterComparison } from "./components/BeforeAfterComparison";
import { ResultsImpact } from "./components/ResultsImpact";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <CaseStudyHero />
      <ProblemStatement />
      <SolutionApproach />
      <BeforeAfterComparison />
      <ResultsImpact />
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Transform Your User Experience?
          </h3>
          <p className="text-lg opacity-90 mb-6">
            Let's discuss how we can help streamline your processes and improve user satisfaction.
          </p>
          <div className="text-sm opacity-75">
            Case Study: Mutual Fund Folio Creation Optimization • 2024
          </div>
        </div>
      </footer>
    </div>
  );
}