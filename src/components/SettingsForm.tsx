import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useSettingsStore } from '../store/useSettingsStore';
import type { Difficulty } from '../types';
import { Button } from './Button';
import styles from './SettingsForm.module.css';

const schema = yup.object().shape({
  difficulty: yup.mixed<Difficulty>().oneOf(['easy', 'medium', 'hard']).required(),
});

type FormData = {
  difficulty: Difficulty;
};

export const SettingsForm = () => {
  const { settings, updateSettings } = useSettingsStore();
  
  const { register, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      difficulty: settings.difficulty,
    },
  });

  const onSubmit = (data: FormData) => {
    let timeLimit = 60;
    switch (data.difficulty) {
      case 'easy': timeLimit = 90; break;
      case 'medium': timeLimit = 60; break;
      case 'hard': timeLimit = 30; break;
    }
    updateSettings({ difficulty: data.difficulty, timeLimit });
    alert('Settings saved!');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label}>Difficulty:</label>
        <select {...register('difficulty')} className={styles.select}>
          <option value="easy">Easy (90s)</option>
          <option value="medium">Medium (60s)</option>
          <option value="hard">Hard (30s)</option>
        </select>
      </div>
      <Button variant="secondary" className={styles.saveButton}>Save Settings</Button>
    </form>
  );
};
