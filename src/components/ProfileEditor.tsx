import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { User, Save, Loader2 } from 'lucide-react';
import { activityLevelLabels, fitnessGoalLabels, dietPreferenceLabels, Profile, Gender, ActivityLevel, FitnessGoal, DietPreference } from '@/lib/fitness-utils';

interface ProfileEditorProps {
  profile: Profile;
  onUpdate: () => void;
}

const ProfileEditor = ({ profile, onUpdate }: ProfileEditorProps) => {
  const { updateProfile } = useProfile();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  const [fullName, setFullName] = useState(profile.full_name || '');
  const [age, setAge] = useState(String(profile.age || ''));
  const [gender, setGender] = useState<Gender | ''>(profile.gender || '');
  const [heightCm, setHeightCm] = useState(String(profile.height_cm || ''));
  const [weightKg, setWeightKg] = useState(String(profile.weight_kg || ''));
  const [activityLevel, setActivityLevel] = useState<ActivityLevel | ''>(profile.activity_level || '');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal | ''>(profile.fitness_goal || '');
  const [dietPreference, setDietPreference] = useState<DietPreference | ''>(profile.diet_preference || '');

  const handleSave = async () => {
    setIsLoading(true);
    
    const { error } = await updateProfile({
      full_name: fullName,
      age: parseInt(age),
      gender: gender as Gender,
      height_cm: parseFloat(heightCm),
      weight_kg: parseFloat(weightKg),
      activity_level: activityLevel as ActivityLevel,
      fitness_goal: fitnessGoal as FitnessGoal,
      diet_preference: dietPreference as DietPreference,
    });
    
    setIsLoading(false);
    
    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update profile. Please try again.",
      });
    } else {
      toast({
        title: "Profile updated!",
        description: "Your changes have been saved.",
      });
      onUpdate();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          Edit Profile
        </CardTitle>
        <CardDescription>
          Update your personal information and fitness preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Your age"
              min={13}
              max={120}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Gender</Label>
            <Select value={gender} onValueChange={(v) => setGender(v as Gender)}>
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              placeholder="Your height"
              min={100}
              max={250}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              placeholder="Your weight"
              min={30}
              max={300}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Activity Level</Label>
            <Select value={activityLevel} onValueChange={(v) => setActivityLevel(v as ActivityLevel)}>
              <SelectTrigger>
                <SelectValue placeholder="Select activity level" />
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
            <Label>Fitness Goal</Label>
            <Select value={fitnessGoal} onValueChange={(v) => setFitnessGoal(v as FitnessGoal)}>
              <SelectTrigger>
                <SelectValue placeholder="Select goal" />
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
            <Label>Diet Preference</Label>
            <Select value={dietPreference} onValueChange={(v) => setDietPreference(v as DietPreference)}>
              <SelectTrigger>
                <SelectValue placeholder="Select preference" />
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
        
        <Button onClick={handleSave} disabled={isLoading} className="w-full md:w-auto">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProfileEditor;
