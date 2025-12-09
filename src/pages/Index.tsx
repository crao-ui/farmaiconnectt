import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, TrendingUp, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "Direct From Farm",
      description: "Connect directly with local farmers for the freshest produce",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "AI-Powered Insights",
      description: "Get intelligent crop recommendations and monitoring",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Community Driven",
      description: "Join a thriving community of farmers and conscious consumers",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Verified Quality",
      description: "All farmers are verified to ensure quality and authenticity",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-full">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold text-foreground">FarmConnect</span>
          </div>
          <Button onClick={() => navigate("/auth")} variant="default">
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--subtle-pattern)]" />
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="flex flex-col items-center text-center gap-8">
            <div className="space-y-6 max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Connecting
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Farms to Tables
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                An AI-powered platform revolutionizing agriculture by connecting farmers
                directly with consumers, offering intelligent crop recommendations and
                seamless marketplace experiences.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button onClick={() => navigate("/auth")} size="lg" className="text-lg">
                  Join as Farmer
                </Button>
                <Button onClick={() => navigate("/auth")} size="lg" variant="outline">
                  Shop Fresh Produce
                </Button>
              </div>
            </div>

            <Card className="w-full max-w-xl bg-card/60 border-primary/10">
              <CardContent className="py-8 text-center">
                <h3 className="text-2xl font-semibold mb-2">Fresh. Verified. Local.</h3>
                <p className="text-muted-foreground mb-4">
                  Discover produce from verified local farmers and get intelligent
                  recommendations tailored to your needs.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <div className="px-4 py-2 bg-primary/10 rounded-md">Fresh Produce</div>
                  <div className="px-4 py-2 bg-accent/10 rounded-md">Verified Farmers</div>
                  <div className="px-4 py-2 bg-secondary/10 rounded-md">Easy Delivery</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            
            <p className="text-xl text-muted-foreground">
              Empowering sustainable agriculture through technology
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="bg-accent/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-accent/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple steps to get started</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                1
              </div>
              <h3 className="text-2xl font-semibold">Create Account</h3>
              <p className="text-muted-foreground">
                Sign up as a farmer, consumer, or distributor
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                2
              </div>
              <h3 className="text-2xl font-semibold">Get Verified</h3>
              <p className="text-muted-foreground">
                Admin verifies your profile for trust and quality
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                3
              </div>
              <h3 className="text-2xl font-semibold">Start Trading</h3>
              <p className="text-muted-foreground">
                List products or shop fresh produce from local farms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="py-12 text-center space-y-6">
              <h2 className="text-4xl font-bold">Ready to Get Started?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of farmers and consumers building a sustainable food ecosystem
              </p>
              <Button onClick={() => navigate("/auth")} size="lg" className="text-lg">
                Create Your Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 FarmConnect. Empowering sustainable agriculture.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
