import { Badge } from '@/components/ui/badge';
import { Workout } from '@/lib/fitness-utils';
import { Timer, Zap } from 'lucide-react';

interface WorkoutCardProps {
  workout: Workout;
  isToday?: boolean;
}

const WorkoutCard = ({ workout, isToday }: WorkoutCardProps) => {
  const getIntensityColor = (intensity: string) => {
    switch (intensity.toLowerCase()) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'moderate-high':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'moderate':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'low':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div 
      className={`p-4 rounded-lg border transition-all ${
        isToday 
          ? 'border-primary bg-primary/5 shadow-md' 
          : 'border-border hover:border-primary/50'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-display font-bold ${
            isToday ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
          }`}>
            {workout.day.slice(0, 3)}
          </div>
          <div>
            <h4 className="font-semibold flex items-center gap-2">
              {workout.name}
              {isToday && (
                <Badge variant="default" className="text-xs">Today</Badge>
              )}
            </h4>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
              <span className="flex items-center gap-1">
                <Timer className="h-3 w-3" />
                {workout.duration}
              </span>
              <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border ${getIntensityColor(workout.intensity)}`}>
                <Zap className="h-3 w-3" />
                {workout.intensity}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-3">
        {workout.exercises.map((exercise, index) => (
          <span 
            key={index} 
            className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-sm"
          >
            {exercise}
          </span>
        ))}
      </div>
    </div>
  );
};

export default WorkoutCard;
