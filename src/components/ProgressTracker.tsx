import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { TrendingUp, Plus, Scale, Loader2, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

interface ProgressEntry {
  id: string;
  weight_kg: number;
  notes: string | null;
  recorded_at: string;
}

const PROGRESS_KEY_PREFIX = 'fitlife_progress_';

function getProgressKey(email: string) {
  return `${PROGRESS_KEY_PREFIX}${email.toLowerCase()}`;
}

function loadEntries(email: string): ProgressEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getProgressKey(email));
    return raw ? (JSON.parse(raw) as ProgressEntry[]) : [];
  } catch {
    return [];
  }
}

function saveEntries(email: string, entries: ProgressEntry[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getProgressKey(email), JSON.stringify(entries));
}

const ProgressTracker = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [entries, setEntries] = useState<ProgressEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [newWeight, setNewWeight] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchEntries = () => {
    if (!user) {
      setEntries([]);
      setLoading(false);
      return;
    }
    
    const stored = loadEntries(user.email);
    setEntries(stored);
    setLoading(false);
  };

  useEffect(() => {
    fetchEntries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  const handleAddEntry = () => {
    if (!user || !newWeight) return;

    setIsSubmitting(true);
    try {
      const current = loadEntries(user.email);
      const entry: ProgressEntry = {
        id: `${Date.now()}`,
        weight_kg: parseFloat(newWeight),
        notes: newNotes || null,
        recorded_at: new Date().toISOString(),
      };
      const next = [entry, ...current];
      saveEntries(user.email, next);
      setEntries(next);

      toast({
        title: "Progress logged!",
        description: "Your weight has been recorded.",
      });
      
      setNewWeight('');
      setNewNotes('');
      setIsOpen(false);
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to log progress. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteEntry = (id: string) => {
    if (!user) return;
    try {
      const current = loadEntries(user.email);
      const next = current.filter((e) => e.id !== id);
      saveEntries(user.email, next);
      setEntries(next);

      toast({
        title: "Entry deleted",
        description: "Progress entry has been removed.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete entry.",
      });
    }
  };

  const weightChange = entries.length >= 2 
    ? entries[0].weight_kg - entries[entries.length - 1].weight_kg 
    : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Progress Tracker
        </CardTitle>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Log Weight
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log Your Weight</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="e.g., 70.5"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  step="0.1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="How are you feeling today?"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleAddEntry} 
                className="w-full"
                disabled={!newWeight || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Entry'
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Scale className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No progress entries yet.</p>
            <p className="text-sm">Start tracking your weight to see your progress!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {weightChange !== 0 && (
              <div className={`p-3 rounded-lg ${
                weightChange < 0 ? 'bg-success/10' : weightChange > 0 ? 'bg-warning/10' : 'bg-muted'
              }`}>
                <p className="text-sm">
                  <span className="font-medium">
                    {weightChange < 0 ? 'Lost' : 'Gained'} {Math.abs(weightChange).toFixed(1)} kg
                  </span>
                  <span className="text-muted-foreground"> since you started tracking</span>
                </p>
              </div>
            )}
            
            <div className="space-y-2">
              {entries.slice(0, 5).map((entry) => (
                <div 
                  key={entry.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Scale className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{Number(entry.weight_kg).toFixed(1)} kg</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(entry.recorded_at), 'MMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {entry.notes && (
                      <span className="text-sm text-muted-foreground max-w-[150px] truncate hidden sm:block">
                        {entry.notes}
                      </span>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleDeleteEntry(entry.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProgressTracker;
