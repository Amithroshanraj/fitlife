import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { Profile } from '@/lib/fitness-utils';

type ProfileUpdate = Partial<Profile>;

const PROFILE_KEY_PREFIX = 'fitlife_profile_';

function getProfileKey(email: string) {
  return `${PROFILE_KEY_PREFIX}${email.toLowerCase()}`;
}

function loadProfile(email: string): Profile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getProfileKey(email));
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

function saveProfile(email: string, profile: Profile) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getProfileKey(email), JSON.stringify(profile));
}

export const useProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const existing = loadProfile(user.email);
      if (existing) {
        setProfile(existing);
      } else {
        const initial: Profile = {
          full_name: user.name,
          profile_completed: false,
        };
        saveProfile(user.email, initial);
        setProfile(initial);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  const updateProfile = async (updates: ProfileUpdate) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const current = loadProfile(user.email) || {};
      const next: Profile = { ...current, ...updates };
      saveProfile(user.email, next);
      setProfile(next);
      return { data: next, error: null };
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to update profile');
      return { data: null, error };
    }
  };

  return { profile, loading, error, updateProfile, refetch: fetchProfile };
};
