import { moods } from '@/data/constants';
import { Select } from './Select';

export function MoodSelector(props) {
  return (
    <Select
      label="Mood"
      options={[
        { value: '', label: 'Select a mood' },
        ...moods.map((mood) => ({ value: mood, label: mood })),
      ]}
      {...props}
    />
  );
}
