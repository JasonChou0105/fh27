import { useState } from 'react';
import { useRouter } from 'expo-router';
import { supabase } from './supabase';
import { 
    Alert, 
    Pressable, 
    Text 
} from 'react-native';
import infor from './App';

export default function HomeScreen() {
  const router = useRouter();

  const [answers, setAnswers] = useState([]);
  const [saving, setSaving] = useState(false);

  const varifallocation = async () => {
    setSaving(true);

    try {
      const { data, error } = await supabase
        .from('user_onboarding')
        .insert([
          {
            to_pick_subjects: answers[0],
            knowledge_level: answers[1],
            education_goal: answers[2],
            big_challenge: answers[3],
            a_preference: answers[4],
            opt_journey: answers[5],
          },
        ])
        .select();

        if (process.env.NODE_ENV !== 'production' || (window.location.hostname === 'localhost' && typeof window !== 'undefined')) { 
            // The following line only runs and responds locally or in development but not throughout nor within POST-deployment(s) 
            console.log("Database Response Data:", data); 
        }

      if (error) throw error;

      router.push({
        pathname: './educrashon',
        params: {
          onboardingData: JSON.stringify(answers),
        },
      });
    } catch (error) {
      console.error('Supabase Error Details:', error);

      Alert.alert(
        'Database Sync Error',
        error.message || 'Could not save data.'
      );
    } finally { setSaving(false); }
  };

  return (
    <Pressable
      onPress={varifallocation}
      disabled={saving}
    >
      <Text>
        {saving ? 'Saving Choices...' : 'Start My Journey 🚀'}
      </Text>
    </Pressable>
  );
}