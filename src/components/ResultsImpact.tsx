import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, DollarSign, Star, Target, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ResultsImpact() {
  const metrics = [
    {
      icon: TrendingUp,
      title: "Conversion Rate",
      value: "+287%",
      description: "From 23% to 89% completion rate",
      color: "text-green-600"
    },
    {
      icon: Users,
      title: "New Users",
      value: "+156%",
      description: "Monthly folio creations increased dramatically",
      color: "text-blue-600"
    },
    {
      icon: DollarSign,
      title: "Revenue Impact",
      value: "+$2.3M",
      description: "Additional AUM in first quarter post-launch",
      color: "text-primary"
    },
    {
      icon: Star,
      title: "User Satisfaction",
      value: "4.7/5",
      description: "Up from 2.3/5 in user feedback surveys",
      color: "text-yellow-600"
    },
    {
      icon: Target,
      title: "Support Tickets",
      value: "-67%",
      description: "Reduction in onboarding-related issues",
      color: "text-green-600"
    },
    {
      icon: Zap,
      title: "Time Saved",
      value: "17min",
      description: "Average time reduction per user",
      color: "text-purple-600"
    }
  ];

  const testimonials = [
    {
      quote: "The new process is incredibly smooth. I was expecting the usual bureaucratic nightmare, but this was actually pleasant!",
      author: "Sarah K.",
      role: "First-time Investor"
    },
    {
      quote: "What used to take me 20+ minutes now takes less than 5. It's a game-changer for busy professionals like me.",
      author: "Raj P.",
      role: "Software Engineer"
    },
    {
      quote: "The auto-fill feature is brilliant. It knew my bank details and just needed verification. So smart!",
      author: "Maria L.",
      role: "Marketing Manager"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Results & Impact</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Measurable Business Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The improvements delivered significant value across user experience, 
            business metrics, and operational efficiency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {metrics.map((metric, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-2">
                  <metric.icon className={`h-8 w-8 ${metric.color}`} />
                </div>
                <CardTitle className="text-lg">{metric.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold mb-2 ${metric.color}`}>
                  {metric.value}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">User Feedback</h3>
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardContent className="pt-6">
                    <blockquote className="text-lg italic mb-4">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center gap-2">
                      <div className="font-semibold">{testimonial.author}</div>
                      <div className="text-muted-foreground">•</div>
                      <div className="text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl transform rotate-2"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzU2NzM5NDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Team collaboration meeting"
              className="relative z-10 rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">
              Key Takeaways
            </h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="space-y-2">
                <div className="text-xl font-bold">User-Centric Design</div>
                <p className="text-muted-foreground">
                  Focus on user needs and pain points drives meaningful improvements
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xl font-bold">Smart Automation</div>
                <p className="text-muted-foreground">
                  Leveraging technology to reduce manual work improves experience
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xl font-bold">Measurable Impact</div>
                <p className="text-muted-foreground">
                  Small UX changes can drive significant business results
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}