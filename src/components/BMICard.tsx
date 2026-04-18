import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity } from 'lucide-react';

interface BMICardProps {
  bmi: number;
  bmiCategory: {
    category: string;
    color: string;
    description: string;
  };
}

const BMICard = ({ bmi, bmiCategory }: BMICardProps) => {
  // Calculate progress percentage (BMI 15-40 range)
  const progressValue = Math.min(Math.max((bmi - 15) / 25 * 100, 0), 100);
  
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-foreground">
          <Activity className="h-5 w-5 text-primary" />
          Body Mass Index (BMI)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-4xl font-bold font-display text-foreground">{bmi.toFixed(1)}</span>
            <span className={`ml-2 font-semibold ${bmiCategory.color}`}>
              {bmiCategory.category}
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <Progress value={progressValue} className="h-3" />
          <div className="flex justify-between text-xs text-muted-foreground dark:text-slate-300">
            <span>Underweight</span>
            <span>Normal</span>
            <span>Overweight</span>
            <span>Obese</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground dark:text-slate-300">{bmiCategory.description}</p>
        
        <div className="grid grid-cols-4 gap-2 pt-2">
          <div className="text-center p-2 rounded-lg bg-info/10">
            <span className="text-xs text-muted-foreground dark:text-slate-300 block">Under</span>
            <span className="text-sm font-medium text-info">&lt;18.5</span>
          </div>
          <div className="text-center p-2 rounded-lg bg-success/10">
            <span className="text-xs text-muted-foreground dark:text-slate-300 block">Normal</span>
            <span className="text-sm font-medium text-success">18.5-24.9</span>
          </div>
          <div className="text-center p-2 rounded-lg bg-warning/10">
            <span className="text-xs text-muted-foreground dark:text-slate-300 block">Over</span>
            <span className="text-sm font-medium text-warning">25-29.9</span>
          </div>
          <div className="text-center p-2 rounded-lg bg-destructive/10">
            <span className="text-xs text-muted-foreground dark:text-slate-300 block">Obese</span>
            <span className="text-sm font-medium text-destructive">≥30</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BMICard;
