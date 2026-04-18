import { Card, CardContent } from '@/components/ui/card';
import { Meal } from '@/lib/fitness-utils';

interface DietCardProps {
  title: string;
  meal: Meal;
  icon: string;
}

const DietCard = ({ title, meal, icon }: DietCardProps) => {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="text-3xl">{icon}</div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-muted-foreground">{meal.name}</p>
              </div>
              <span className="text-sm font-medium text-primary">{meal.calories}</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {meal.items.map((item, index) => (
                  <span 
                    key={index} 
                    className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
              
              <p className="text-xs text-muted-foreground mt-2 pt-2 border-t">
                {meal.macros}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DietCard;
