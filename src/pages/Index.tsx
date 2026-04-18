import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Dumbbell, Apple, TrendingUp, ArrowRight, Loader2 } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <Dumbbell className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">FitLife</span>
          </div>
          <Link to="/auth">
            <Button variant="outline">Login</Button>
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Personalized Fitness & Diet Recommendations
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Your Journey to a
            <span className="text-gradient block">Healthier You</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Get personalized workout plans, diet recommendations, and track your progress — 
            all based on your unique body metrics and fitness goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Link to="/auth">
              <Button size="lg" className="w-full sm:w-auto gap-2 shadow-glow">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto">
          {[
            {
              icon: Dumbbell,
              title: "Custom Workouts",
              description: "Weekly workout plans tailored to your fitness goals, whether it's weight loss, muscle gain, or maintenance.",
              color: "text-primary",
              bgColor: "bg-primary/10"
            },
            {
              icon: Apple,
              title: "Diet Plans",
              description: "Personalized meal recommendations based on your calorie needs and dietary preferences (veg/non-veg).",
              color: "text-success",
              bgColor: "bg-success/10"
            },
            {
              icon: TrendingUp,
              title: "Track Progress",
              description: "Monitor your weight changes over time and see your improvements with easy-to-understand metrics.",
              color: "text-accent",
              bgColor: "bg-accent/10"
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-24 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Sign Up", desc: "Create your free account" },
              { step: "2", title: "Enter Details", desc: "Age, weight, height, goals" },
              { step: "3", title: "Get Plan", desc: "Receive personalized recommendations" },
              { step: "4", title: "Track", desc: "Monitor your progress" }
            ].map((item, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center mx-auto mb-3 text-primary-foreground font-bold">
                  {item.step}
                </div>
                <h4 className="font-semibold mb-1">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 container mx-auto px-4 py-8 mt-12 border-t">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Dumbbell className="h-4 w-4" />
            <span>FitLife — Your Personalized Fitness Companion</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for academic purposes • Zero cost • Open source tools
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
