import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowRight, User, Ruler, Scale, Activity, Target, Utensils } from 'lucide-react';
import { activityLevelLabels, fitnessGoalLabels, dietPreferenceLabels, Gender, ActivityLevel, FitnessGoal, DietPreference } from '@/lib/fitness-utils';

const ProfileSetup = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading, updateProfile } = useProfile();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(false);
  const [nameOnlyMode, setNameOnlyMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  
  // Form state
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender | ''>('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel | ''>('');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal | ''>('');
  const [dietPreference, setDietPreference] = useState<DietPreference | ''>('');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (profile?.profile_completed) {
      navigate('/dashboard');
    }
    // If profile exists but doesn't have a full_name, show a simple name prompt first
    if (profile && !profile.full_name) {
      setNameOnlyMode(true);
      setFullName('');
    }
  }, [profile, navigate]);

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return age && gender && parseInt(age) >= 13 && parseInt(age) <= 120;
      case 2:
        return heightCm && weightKg && parseFloat(heightCm) > 0 && parseFloat(weightKg) > 0;
      case 3:
        return activityLevel && fitnessGoal && dietPreference;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    if (!isStepValid()) return;

    setIsLoading(true);
    const { error } = await updateProfile({
      age: parseInt(age),
      gender: gender as Gender,
      height_cm: parseFloat(heightCm),
      weight_kg: parseFloat(weightKg),
      activity_level: activityLevel as ActivityLevel,
      fitness_goal: fitnessGoal as FitnessGoal,
      diet_preference: dietPreference as DietPreference,
      profile_completed: true,
    });
    setIsLoading(false);

    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save profile. Please try again.",
      });
    } else {
      toast({
        title: "Profile complete!",
        description: "Your personalized recommendations are ready.",
      });
      navigate('/dashboard');
    }
  };

  const handleSaveNameOnly = async () => {
    if (!fullName || fullName.trim().length < 2) return;
    setIsLoading(true);
    const { error } = await updateProfile({ full_name: fullName.trim() });
    setIsLoading(false);

    if (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save name. Please try again.' });
    } else {
      toast({ title: 'Name saved', description: 'Your profile has been updated.' });
      // exit name-only mode and continue setup
      setNameOnlyMode(false);
    }
  };

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (nameOnlyMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md relative animate-fade-in shadow-xl border-border/50">
          <CardHeader className="text-center space-y-4">
            <CardTitle className="text-2xl font-display">Welcome</CardTitle>
            <CardDescription>Please enter your full name to complete your profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input
                  id="full-name"
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="outline" onClick={() => { setNameOnlyMode(false); navigate('/auth'); }} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSaveNameOnly} disabled={isLoading || fullName.trim().length < 2} className="flex-1">
                  {isLoading ? 'Saving...' : 'Save'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <Card className="w-full max-w-lg relative animate-fade-in shadow-xl border-border/50">
        <CardHeader className="text-center">
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-12 rounded-full transition-colors ${
                  s <= step ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
          <CardTitle className="text-2xl font-display">
            {step === 1 && 'Personal Details'}
            {step === 2 && 'Body Measurements'}
            {step === 3 && 'Fitness Goals'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Tell us about yourself to personalize your experience'}
            {step === 2 && 'We need this to calculate your BMI and calorie needs'}
            {step === 3 && 'Set your goals and dietary preferences'}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div className="space-y-2">
                <Label htmlFor="age" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Age
                </Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min={13}
                  max={120}
                />
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Gender
                </Label>
                <RadioGroup
                  value={gender}
                  onValueChange={(value) => setGender(value as Gender)}
                  className="grid grid-cols-3 gap-4"
                >
                  {['male', 'female', 'other'].map((g) => (
                    <div key={g}>
                      <RadioGroupItem
                        value={g}
                        id={g}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={g}
                        className="flex flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-colors"
                      >
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="space-y-2">
                <Label htmlFor="height" className="flex items-center gap-2">
                  <Ruler className="h-4 w-4" />
                  Height (cm)
                </Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="e.g., 175"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  min={100}
                  max={250}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-2">
                  <Scale className="h-4 w-4" />
                  Weight (kg)
                </Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="e.g., 70"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  min={30}
                  max={300}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Activity Level
                </Label>
                <Select value={activityLevel} onValueChange={(v) => setActivityLevel(v as ActivityLevel)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your activity level" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(activityLevelLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Fitness Goal
                </Label>
                <Select value={fitnessGoal} onValueChange={(v) => setFitnessGoal(v as FitnessGoal)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your goal" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(fitnessGoalLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Utensils className="h-4 w-4" />
                  Diet Preference
                </Label>
                <Select value={dietPreference} onValueChange={(v) => setDietPreference(v as DietPreference)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your preference" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(dietPreferenceLabels).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                Back
              </Button>
            )}
            {step < totalSteps ? (
              <Button onClick={handleNext} disabled={!isStepValid()} className="flex-1">
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={!isStepValid() || isLoading} className="flex-1">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    Complete Setup
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileSetup;
