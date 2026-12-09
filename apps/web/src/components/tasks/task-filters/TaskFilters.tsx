import {
  Button,
} from '@fluentui/react-components';
import {
  Add16Regular,
} from '@fluentui/react-icons';
import { useTaskFiltersStyles } from './TaskFilters.style';

interface TaskFiltersProps {
  onAddNewTask?: () => void;
}

export const TaskFilters = ({ onAddNewTask }: TaskFiltersProps) => {
  const styles = useTaskFiltersStyles();

  return (
    <div className={styles.container}>
      {onAddNewTask && (
        <Button
          appearance="primary"
          icon={<Add16Regular />}
          className={styles.createButton}
          onClick={onAddNewTask}
        >
          Buat Tugas Baru
        </Button>
      )}
    </div>
  );
};