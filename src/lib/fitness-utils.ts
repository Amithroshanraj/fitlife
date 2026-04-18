// BMI Calculation and Classification
export const calculateBMI = (weightKg: number, heightCm: number): number => {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
};

export const getBMICategory = (bmi: number): { category: string; color: string; description: string } => {
  if (bmi < 18.5) {
    return { 
      category: "Underweight", 
      color: "text-info",
      description: "You may need to gain some weight for optimal health."
    };
  } else if (bmi < 25) {
    return { 
      category: "Normal", 
      color: "text-success",
      description: "Great! You're at a healthy weight."
    };
  } else if (bmi < 30) {
    return { 
      category: "Overweight", 
      color: "text-warning",
      description: "Consider making lifestyle changes to reach a healthier weight."
    };
  } else {
    return { 
      category: "Obese", 
      color: "text-destructive",
      description: "It's recommended to consult a healthcare professional."
    };
  }
};

// Calculate Daily Calorie Needs (Mifflin-St Jeor Equation)
export const calculateTDEE = (
  weightKg: number,
  heightCm: number,
  age: number,
  gender: string,
  activityLevel: string
): number => {
  // BMR calculation
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }

  // Activity multipliers
  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
    extra_active: 1.9,
  };

  return Math.round(bmr * (activityMultipliers[activityLevel] || 1.2));
};

// Get adjusted calories based on goal
export const getGoalCalories = (tdee: number, goal: string): number => {
  switch (goal) {
    case 'weight_loss':
      return Math.round(tdee - 500); // 500 calorie deficit
    case 'muscle_gain':
      return Math.round(tdee + 300); // 300 calorie surplus
    case 'maintenance':
    default:
      return tdee;
  }
};

// Workout Plans based on goals
export interface Workout {
  day: string;
  name: string;
  exercises: string[];
  duration: string;
  intensity: string;
}

export const getWorkoutPlan = (goal: string, activityLevel: string): Workout[] => {
  const basePlans: Record<string, Workout[]> = {
    weight_loss: [
      {
        day: "Monday",
        name: "Full Body HIIT",
        exercises: ["Jumping Jacks", "Burpees", "Mountain Climbers", "High Knees", "Squat Jumps"],
        duration: "30-40 min",
        intensity: "High"
      },
      {
        day: "Tuesday",
        name: "Cardio & Core",
        exercises: ["Running/Walking", "Planks", "Bicycle Crunches", "Leg Raises", "Russian Twists"],
        duration: "45 min",
        intensity: "Moderate"
      },
      {
        day: "Wednesday",
        name: "Active Recovery",
        exercises: ["Light Walking", "Stretching", "Yoga Flow", "Foam Rolling"],
        duration: "30 min",
        intensity: "Low"
      },
      {
        day: "Thursday",
        name: "Lower Body Circuit",
        exercises: ["Squats", "Lunges", "Glute Bridges", "Calf Raises", "Step-ups"],
        duration: "35 min",
        intensity: "High"
      },
      {
        day: "Friday",
        name: "Upper Body & Cardio",
        exercises: ["Push-ups", "Dumbbell Rows", "Shoulder Press", "Tricep Dips", "Jump Rope"],
        duration: "40 min",
        intensity: "Moderate-High"
      },
      {
        day: "Saturday",
        name: "Outdoor Activity",
        exercises: ["Hiking", "Cycling", "Swimming", "Sports of choice"],
        duration: "60 min",
        intensity: "Moderate"
      },
      {
        day: "Sunday",
        name: "Rest Day",
        exercises: ["Light stretching", "Relaxation", "Meal prep"],
        duration: "Rest",
        intensity: "None"
      }
    ],
    muscle_gain: [
      {
        day: "Monday",
        name: "Chest & Triceps",
        exercises: ["Bench Press", "Incline Dumbbell Press", "Cable Flyes", "Tricep Pushdowns", "Dips"],
        duration: "60 min",
        intensity: "High"
      },
      {
        day: "Tuesday",
        name: "Back & Biceps",
        exercises: ["Deadlifts", "Pull-ups", "Barbell Rows", "Lat Pulldowns", "Bicep Curls"],
        duration: "60 min",
        intensity: "High"
      },
      {
        day: "Wednesday",
        name: "Rest / Light Cardio",
        exercises: ["Light walking", "Stretching", "Mobility work"],
        duration: "20-30 min",
        intensity: "Low"
      },
      {
        day: "Thursday",
        name: "Shoulders & Arms",
        exercises: ["Overhead Press", "Lateral Raises", "Front Raises", "Hammer Curls", "Skull Crushers"],
        duration: "55 min",
        intensity: "High"
      },
      {
        day: "Friday",
        name: "Legs",
        exercises: ["Squats", "Leg Press", "Romanian Deadlifts", "Leg Curls", "Calf Raises"],
        duration: "60 min",
        intensity: "High"
      },
      {
        day: "Saturday",
        name: "Full Body Power",
        exercises: ["Clean & Press", "Farmer's Walk", "Box Jumps", "Battle Ropes", "Core Work"],
        duration: "50 min",
        intensity: "High"
      },
      {
        day: "Sunday",
        name: "Rest Day",
        exercises: ["Complete rest", "Light stretching", "Recovery"],
        duration: "Rest",
        intensity: "None"
      }
    ],
    maintenance: [
      {
        day: "Monday",
        name: "Upper Body",
        exercises: ["Push-ups", "Rows", "Shoulder Press", "Bicep Curls", "Tricep Extensions"],
        duration: "45 min",
        intensity: "Moderate"
      },
      {
        day: "Tuesday",
        name: "Cardio",
        exercises: ["Running/Jogging", "Cycling", "Rowing Machine", "Elliptical"],
        duration: "30-40 min",
        intensity: "Moderate"
      },
      {
        day: "Wednesday",
        name: "Lower Body",
        exercises: ["Squats", "Lunges", "Deadlifts", "Leg Press", "Calf Raises"],
        duration: "45 min",
        intensity: "Moderate"
      },
      {
        day: "Thursday",
        name: "Active Recovery",
        exercises: ["Yoga", "Swimming", "Light walking", "Stretching"],
        duration: "30 min",
        intensity: "Low"
      },
      {
        day: "Friday",
        name: "Full Body Circuit",
        exercises: ["Squats", "Push-ups", "Rows", "Lunges", "Planks"],
        duration: "40 min",
        intensity: "Moderate"
      },
      {
        day: "Saturday",
        name: "Sports / Recreation",
        exercises: ["Tennis", "Basketball", "Hiking", "Cycling"],
        duration: "60 min",
        intensity: "Varies"
      },
      {
        day: "Sunday",
        name: "Rest Day",
        exercises: ["Light stretching", "Relaxation"],
        duration: "Rest",
        intensity: "None"
      }
    ]
  };

  return basePlans[goal] || basePlans.maintenance;
};

// Diet Plans based on goals and preferences
export interface Meal {
  name: string;
  items: string[];
  calories: string;
  macros: string;
}

export interface DietPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal;
}

export const getDietPlan = (goal: string, dietPreference: string, targetCalories: number): DietPlan => {
  const isVeg = dietPreference === 'vegetarian';
  
  const plans: Record<string, Record<string, DietPlan>> = {
    weight_loss: {
      vegetarian: {
        breakfast: {
          name: "Protein-Packed Start",
          items: ["Greek yogurt with berries", "Chia seeds", "Green tea", "Almonds (handful)"],
          calories: "~350 kcal",
          macros: "Protein: 20g | Carbs: 35g | Fat: 12g"
        },
        lunch: {
          name: "Veggie Power Bowl",
          items: ["Quinoa salad", "Chickpeas", "Mixed vegetables", "Olive oil dressing", "Feta cheese"],
          calories: "~450 kcal",
          macros: "Protein: 18g | Carbs: 50g | Fat: 15g"
        },
        dinner: {
          name: "Light & Satisfying",
          items: ["Lentil soup", "Whole wheat bread", "Steamed broccoli", "Paneer tikka (small portion)"],
          calories: "~400 kcal",
          macros: "Protein: 22g | Carbs: 40g | Fat: 10g"
        },
        snacks: {
          name: "Healthy Bites",
          items: ["Apple slices with peanut butter", "Carrot sticks", "Roasted makhana"],
          calories: "~200 kcal",
          macros: "Protein: 6g | Carbs: 25g | Fat: 8g"
        }
      },
      non_vegetarian: {
        breakfast: {
          name: "High Protein Morning",
          items: ["Scrambled eggs (2)", "Whole grain toast", "Avocado", "Black coffee"],
          calories: "~380 kcal",
          macros: "Protein: 24g | Carbs: 30g | Fat: 16g"
        },
        lunch: {
          name: "Lean Protein Plate",
          items: ["Grilled chicken breast", "Brown rice", "Mixed salad", "Olive oil vinaigrette"],
          calories: "~480 kcal",
          macros: "Protein: 35g | Carbs: 45g | Fat: 12g"
        },
        dinner: {
          name: "Light Fish Dinner",
          items: ["Baked salmon", "Steamed vegetables", "Quinoa", "Lemon herb dressing"],
          calories: "~420 kcal",
          macros: "Protein: 32g | Carbs: 30g | Fat: 15g"
        },
        snacks: {
          name: "Protein Snacks",
          items: ["Boiled eggs (2)", "Cucumber slices", "Mixed nuts (small handful)"],
          calories: "~180 kcal",
          macros: "Protein: 14g | Carbs: 8g | Fat: 12g"
        }
      }
    },
    muscle_gain: {
      vegetarian: {
        breakfast: {
          name: "Mass Building Breakfast",
          items: ["Paneer bhurji", "Whole wheat paratha", "Banana shake with oats", "Almonds"],
          calories: "~650 kcal",
          macros: "Protein: 30g | Carbs: 70g | Fat: 25g"
        },
        lunch: {
          name: "Protein-Rich Lunch",
          items: ["Rajma (kidney beans) curry", "Brown rice", "Curd", "Mixed vegetable sabzi"],
          calories: "~700 kcal",
          macros: "Protein: 28g | Carbs: 85g | Fat: 20g"
        },
        dinner: {
          name: "Recovery Dinner",
          items: ["Tofu stir-fry", "Whole wheat roti (2)", "Dal", "Cottage cheese salad"],
          calories: "~600 kcal",
          macros: "Protein: 32g | Carbs: 65g | Fat: 18g"
        },
        snacks: {
          name: "Muscle Fuel",
          items: ["Protein shake", "Peanut butter toast", "Greek yogurt", "Trail mix"],
          calories: "~450 kcal",
          macros: "Protein: 30g | Carbs: 40g | Fat: 18g"
        }
      },
      non_vegetarian: {
        breakfast: {
          name: "Power Breakfast",
          items: ["Egg omelette (4 eggs)", "Whole grain toast (2)", "Banana", "Milk"],
          calories: "~700 kcal",
          macros: "Protein: 38g | Carbs: 65g | Fat: 28g"
        },
        lunch: {
          name: "Muscle Building Lunch",
          items: ["Grilled chicken (200g)", "Sweet potato", "Steamed broccoli", "Rice"],
          calories: "~750 kcal",
          macros: "Protein: 50g | Carbs: 70g | Fat: 18g"
        },
        dinner: {
          name: "Protein-Packed Dinner",
          items: ["Lean beef/Fish curry", "Brown rice", "Mixed vegetables", "Curd"],
          calories: "~650 kcal",
          macros: "Protein: 45g | Carbs: 60g | Fat: 20g"
        },
        snacks: {
          name: "Gains Snacks",
          items: ["Protein shake", "Chicken sandwich", "Boiled eggs (3)", "Almonds"],
          calories: "~500 kcal",
          macros: "Protein: 45g | Carbs: 35g | Fat: 18g"
        }
      }
    },
    maintenance: {
      vegetarian: {
        breakfast: {
          name: "Balanced Morning",
          items: ["Oatmeal with fruits", "Milk", "Mixed nuts", "Honey"],
          calories: "~450 kcal",
          macros: "Protein: 15g | Carbs: 60g | Fat: 15g"
        },
        lunch: {
          name: "Wholesome Lunch",
          items: ["Dal rice", "Vegetable curry", "Raita", "Roti"],
          calories: "~550 kcal",
          macros: "Protein: 20g | Carbs: 75g | Fat: 15g"
        },
        dinner: {
          name: "Comfort Dinner",
          items: ["Palak paneer", "Jeera rice", "Mixed salad", "Buttermilk"],
          calories: "~500 kcal",
          macros: "Protein: 22g | Carbs: 55g | Fat: 18g"
        },
        snacks: {
          name: "Energy Bites",
          items: ["Fruit bowl", "Sprouts chaat", "Tea with biscuits"],
          calories: "~300 kcal",
          macros: "Protein: 10g | Carbs: 45g | Fat: 8g"
        }
      },
      non_vegetarian: {
        breakfast: {
          name: "Classic Breakfast",
          items: ["Eggs (2) any style", "Toast", "Fresh juice", "Fruits"],
          calories: "~450 kcal",
          macros: "Protein: 20g | Carbs: 50g | Fat: 16g"
        },
        lunch: {
          name: "Balanced Plate",
          items: ["Chicken curry", "Rice", "Salad", "Yogurt"],
          calories: "~600 kcal",
          macros: "Protein: 35g | Carbs: 60g | Fat: 18g"
        },
        dinner: {
          name: "Evening Meal",
          items: ["Fish fry", "Chapati (2)", "Mixed vegetables", "Dal"],
          calories: "~550 kcal",
          macros: "Protein: 30g | Carbs: 55g | Fat: 16g"
        },
        snacks: {
          name: "Light Snacks",
          items: ["Cheese sandwich", "Fruits", "Buttermilk"],
          calories: "~300 kcal",
          macros: "Protein: 12g | Carbs: 35g | Fat: 10g"
        }
      }
    }
  };

  const preference = isVeg ? 'vegetarian' : 'non_vegetarian';
  return plans[goal]?.[preference] || plans.maintenance[preference];
};

// Activity level labels
export const activityLevelLabels: Record<string, string> = {
  sedentary: "Sedentary (little or no exercise)",
  lightly_active: "Lightly Active (1-3 days/week)",
  moderately_active: "Moderately Active (3-5 days/week)",
  very_active: "Very Active (6-7 days/week)",
  extra_active: "Extra Active (very hard exercise)"
};

// Fitness goal labels
export const fitnessGoalLabels: Record<string, string> = {
  weight_loss: "Weight Loss",
  muscle_gain: "Muscle Gain",
  maintenance: "Maintenance"
};

// Diet preference labels
export const dietPreferenceLabels: Record<string, string> = {
  vegetarian: "Vegetarian",
  non_vegetarian: "Non-Vegetarian"
};

// Type definitions
export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active';
export type FitnessGoal = 'weight_loss' | 'muscle_gain' | 'maintenance';
export type DietPreference = 'vegetarian' | 'non_vegetarian';

export type Profile = {
  full_name?: string;
  profile_completed?: boolean;
  weight_kg?: number;
  height_cm?: number;
  age?: number;
  gender?: Gender;
  activity_level?: ActivityLevel;
  fitness_goal?: FitnessGoal;
  diet_preference?: DietPreference;
};
