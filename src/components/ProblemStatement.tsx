import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { AlertTriangle, Clock, Users, TrendingDown } from "lucide-react";

export function ProblemStatement() {
  const painPoints = [
    {
      icon: Clock,
      title: "Lengthy Process",
      description: "Users spent an average of 20 minutes completing folio creation, leading to high abandonment rates."
    },
    {
      icon: AlertTriangle,
      title: "Complex Forms",
      description: "Multiple confusing steps with unclear requirements and validation errors."
    },
    {
      icon: Users,
      title: "Poor User Experience",
      description: "68% of users reported frustration with the current process, citing it as the main barrier to investing."
    },
    {
      icon: TrendingDown,
      title: "Low Conversion",
      description: "Only 23% of users who started the process actually completed their folio creation."
    }
  ];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            The Challenge We Faced
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our original folio creation process was a significant barrier preventing users from 
            starting their investment journey. Let's examine the key issues we identified.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {painPoints.map((point, index) => (
            <Card key={index} className="border-l-4 border-l-destructive">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <point.icon className="h-6 w-6 text-destructive" />
                  <CardTitle className="text-lg">{point.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {point.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Key Statistics - Before Optimization
          </h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-destructive">77%</div>
              <div className="text-muted-foreground">Abandonment Rate</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-destructive">20min</div>
              <div className="text-muted-foreground">Average Completion Time</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-destructive">2.3/5</div>
              <div className="text-muted-foreground">User Satisfaction Score</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}