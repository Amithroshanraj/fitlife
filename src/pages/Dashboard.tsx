import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  Loader2, LogOut, Dumbbell, Apple, Activity, TrendingUp, 
  User, Settings, ChevronRight, Flame, Timer, Zap
} from 'lucide-react';
import { 
  calculateBMI, 
  getBMICategory, 
  calculateTDEE, 
  getGoalCalories,
  getWorkoutPlan,
  getDietPlan,
  fitnessGoalLabels,
  dietPreferenceLabels,
  activityLevelLabels,
  Workout,
  DietPlan
} from '@/lib/fitness-utils';
import BMICard from '@/components/BMICard';
import WorkoutCard from '@/components/WorkoutCard';
import DietCard from '@/components/DietCard';
import ProgressTracker from '@/components/ProgressTracker';
import ProfileEditor from '@/components/ProfileEditor';
import { ThemeToggle } from '@/components/ThemeToggle';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const { profile, loading: profileLoading, refetch } = useProfile();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!profileLoading && profile && !profile.profile_completed) {
      navigate('/setup');
    }
  }, [profile, profileLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "See you next time!",
    });
    navigate('/');
  };

  if (authLoading || profileLoading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const bmi = calculateBMI(Number(profile.weight_kg), Number(profile.height_cm));
  const firstName = profile.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';
  const bmiCategory = getBMICategory(bmi);
  const tdee = calculateTDEE(
    Number(profile.weight_kg),
    Number(profile.height_cm),
    profile.age || 25,
    profile.gender || 'male',
    profile.activity_level || 'sedentary'
  );
  const goalCalories = getGoalCalories(tdee, profile.fitness_goal || 'maintenance');
  const workoutPlan = getWorkoutPlan(profile.fitness_goal || 'maintenance', profile.activity_level || 'sedentary');
  const dietPlan = getDietPlan(profile.fitness_goal || 'maintenance', profile.diet_preference || 'non_vegetarian', goalCalories);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Dumbbell className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg">FitLife</h1>
              <p className="text-xs text-muted-foreground dark:text-slate-400">Your fitness companion</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground dark:text-slate-400 hidden sm:block">
              Hi, {profile.full_name?.split(' ')[0] || 'there'}!
            </span>
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Welcome back, {firstName}!</h2>
          <p className="text-muted-foreground dark:text-slate-400">Here's your personalized summary for today.</p>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="workout" className="flex items-center gap-2">
              <Dumbbell className="h-4 w-4" />
              <span className="hidden sm:inline">Workout</span>
            </TabsTrigger>
            <TabsTrigger value="diet" className="flex items-center gap-2">
              <Apple className="h-4 w-4" />
              <span className="hidden sm:inline">Diet</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 animate-fade-in">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="gradient-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Activity className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-white">BMI</p>
                      <p className="text-xl font-bold">{bmi.toFixed(1)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="gradient-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Flame className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-white">Daily Calories</p>
                      <p className="text-xl font-bold">{goalCalories}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="gradient-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-white">Goal</p>
                      <p className="text-lg font-bold truncate">
                        {fitnessGoalLabels[profile.fitness_goal || 'maintenance']}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="gradient-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-info" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-white">Activity</p>
                      <p className="text-sm font-bold truncate">
                        {(activityLevelLabels[profile.activity_level || 'sedentary'] || '').split(' ')[0]}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* BMI Details */}
            <BMICard bmi={bmi} bmiCategory={bmiCategory} />

            {/* Today's Highlights */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Dumbbell className="h-5 w-5 text-primary" />
                    Today's Workout
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {workoutPlan[0] && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{workoutPlan[0].name}</h4>
                        <span className="text-sm text-muted-foreground dark:text-slate-400">{workoutPlan[0].duration}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {workoutPlan[0].exercises.slice(0, 3).map((ex, i) => (
                          <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-sm">
                            {ex}
                          </span>
                        ))}
                        {workoutPlan[0].exercises.length > 3 && (
                          <span className="px-2 py-1 text-muted-foreground dark:text-slate-400 text-sm">
                            +{workoutPlan[0].exercises.length - 3} more
                          </span>
                        )}
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full mt-2"
                        onClick={() => setActiveTab('workout')}
                      >
                        View Full Plan
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Apple className="h-5 w-5 text-success" />
                    Today's Meals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground dark:text-slate-400">Breakfast</span>
                      <span className="font-medium">{dietPlan.breakfast.calories}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground dark:text-slate-400">Lunch</span>
                      <span className="font-medium">{dietPlan.lunch.calories}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground dark:text-slate-400">Dinner</span>
                      <span className="font-medium">{dietPlan.dinner.calories}</span>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full mt-2"
                      onClick={() => setActiveTab('diet')}
                    >
                      View Full Plan
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Progress Tracker */}
            <ProgressTracker />
          </TabsContent>

          {/* Workout Tab */}
          <TabsContent value="workout" className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  Your Weekly Workout Plan
                </CardTitle>
                <CardDescription>
                  Personalized for {fitnessGoalLabels[profile.fitness_goal || 'maintenance'].toLowerCase()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {workoutPlan.map((workout, index) => (
                  <WorkoutCard key={index} workout={workout} isToday={index === new Date().getDay() - 1} />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Diet Tab */}
          <TabsContent value="diet" className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Apple className="h-5 w-5 text-success" />
                  Your Daily Diet Plan
                </CardTitle>
                <CardDescription>
                  {dietPreferenceLabels[profile.diet_preference || 'non_vegetarian']} • 
                  Target: {goalCalories} calories/day
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <DietCard title="Breakfast" meal={dietPlan.breakfast} icon="🌅" />
                <DietCard title="Lunch" meal={dietPlan.lunch} icon="☀️" />
                <DietCard title="Dinner" meal={dietPlan.dinner} icon="🌙" />
                <DietCard title="Snacks" meal={dietPlan.snacks} icon="🍎" />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6 animate-fade-in">
            <ProfileEditor profile={profile} onUpdate={refetch} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
