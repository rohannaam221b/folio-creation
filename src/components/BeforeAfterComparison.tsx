import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowRight, Clock, AlertCircle, CheckCircle, Users, TrendingUp } from "lucide-react";

export function BeforeAfterComparison() {
  const comparisonData = [
    {
      metric: "Completion Time",
      before: "20 minutes",
      after: "3-4 minutes",
      improvement: "85% reduction",
      icon: Clock
    },
    {
      metric: "Abandonment Rate",
      before: "77%",
      after: "12%",
      improvement: "65% reduction",
      icon: Users
    },
    {
      metric: "User Satisfaction",
      before: "2.3/5",
      after: "4.7/5",
      improvement: "104% increase",
      icon: TrendingUp
    },
    {
      metric: "Form Fields",
      before: "47 fields",
      after: "12 fields",
      improvement: "74% reduction",
      icon: AlertCircle
    }
  ];

  const processSteps = {
    before: [
      "Personal information form (8 minutes)",
      "Bank details verification (4 minutes)",
      "Document upload process (3 minutes)",
      "Manual KYC verification (3 minutes)",
      "Final review and confirmation (2 minutes)"
    ],
    after: [
      "Smart auto-fill personal details (45 seconds)",
      "One-click bank verification (30 seconds)",
      "Instant document processing (60 seconds)",
      "Automated KYC check (45 seconds)",
      "Quick confirmation (30 seconds)"
    ]
  };

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Impact Analysis</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Before vs. After: The Transformation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A detailed comparison showing the dramatic improvements we achieved 
            across all key metrics and user experience indicators.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {comparisonData.map((item, index) => (
            <Card key={index} className="text-center">
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-2">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">{item.metric}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-destructive font-semibold">{item.before}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <span className="text-green-600 font-semibold">{item.after}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {item.improvement}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-destructive/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-destructive" />
                <CardTitle className="text-xl">Before: The Old Process</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {processSteps.before.map((step, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-destructive/5 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center text-sm font-semibold text-destructive mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-relaxed">{step}</p>
                  </div>
                ))}
                <div className="mt-6 p-4 bg-destructive/10 rounded-lg text-center">
                  <p className="font-semibold text-destructive">Total Time: ~20 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-600/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <CardTitle className="text-xl">After: The New Experience</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {processSteps.after.map((step, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-sm font-semibold text-green-600 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-relaxed">{step}</p>
                  </div>
                ))}
                <div className="mt-6 p-4 bg-green-100 rounded-lg text-center">
                  <p className="font-semibold text-green-600">Total Time: ~3-4 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}