import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CaseStudyHero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-accent/20 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                UX Case Study
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Reducing Mutual Fund Folio Creation Time by{" "}
                <span className="text-primary">85%</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                How we streamlined the investment onboarding process from a 
                frustrating 20-minute ordeal to a seamless 3-4 minute experience.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-destructive">20min</div>
                <div className="text-sm text-muted-foreground">Before</div>
              </div>
              <div className="text-2xl text-muted-foreground self-center">→</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">3-4min</div>
                <div className="text-sm text-muted-foreground">After</div>
              </div>
              <div className="text-center ml-8">
                <div className="text-3xl font-bold text-primary">85%</div>
                <div className="text-sm text-muted-foreground">Reduction</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl transform rotate-3"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1653378972336-103e1ea62721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBpbnZlc3RtZW50JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1Njc0NzM0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Financial investment dashboard"
              className="relative z-10 rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}