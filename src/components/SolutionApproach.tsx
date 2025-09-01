import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle, Zap, Smartphone, FileText, Shield, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function SolutionApproach() {
  const solutions = [
    {
      icon: Zap,
      title: "Smart Auto-Fill",
      description: "Implemented intelligent form filling using user data and bank information to reduce manual input by 70%."
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Redesigned the entire flow with mobile users in mind, creating a seamless touch-friendly experience."
    },
    {
      icon: FileText,
      title: "Simplified Forms",
      description: "Reduced form fields from 47 to 12 essential fields by removing redundant information and smart defaults."
    },
    {
      icon: Shield,
      title: "Real-time Validation",
      description: "Added instant feedback and validation to prevent errors and guide users through the process smoothly."
    }
  ];

  const improvements = [
    "Eliminated 3 unnecessary verification steps",
    "Introduced progressive disclosure for complex information",
    "Added smart document upload with auto-detection",
    "Implemented one-click bank account verification",
    "Created contextual help and guidance",
    "Optimized API calls to reduce loading times by 60%"
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Our Solution</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            How We Transformed the Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We took a user-centered approach to completely reimagine the folio creation process, 
            focusing on speed, simplicity, and user satisfaction.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Key Solution Components</h3>
            <div className="space-y-4">
              {solutions.map((solution, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <solution.icon className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">{solution.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {solution.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl transform -rotate-2"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1658953229625-aad99d7603b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU2NzQyMTc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Mobile app interface"
              className="relative z-10 rounded-2xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold mb-8 text-center">
            Major Improvements Implemented
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {improvements.map((improvement, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="leading-relaxed">{improvement}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}