import {
  makeStyles,
  tokens,
  Text,
  Button,
  Dropdown,
  Option,
} from '@fluentui/react-components';
import {
  ChevronLeft16Regular,
  ChevronRight16Regular,
} from '@fluentui/react-icons';
import { appTokens } from '@/styles';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: appTokens.radii.card,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxShadow: appTokens.shadows.card,
    gap: '12px',
  },
  infoText: {
    color: tokens.colorNeutralForeground2,
    fontSize: '13px',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  pageSizeDropdown: {
    minWidth: '140px',
    height: '36px',
    minHeight: '36px',
    borderRadius: appTokens.radii.control,
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    transition: appTokens.transitions.normal,
    ':after': {
      display: 'none',
    },
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      border: `1px solid ${tokens.colorNeutralStroke1}`,
    },
    ':focus-within': {
      border: `1px solid ${appTokens.colors.brand}`,
      boxShadow: appTokens.colors.brandFocus,
    },
  },
  paginationButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  pageButton: {
    height: '36px',
    borderRadius: appTokens.radii.control,
    border: 'none',
    transition: appTokens.transitions.fast,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
    ':active': {
      transform: 'scale(0.97)',
    },
  },
});

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
}

export const Pagination = ({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) => {
  const styles = useStyles();

  const startItem = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, total);

  return (
    <div className={styles.container}>
      <Text size={300} className={styles.infoText}>
        Menampilkan <strong>{startItem}</strong> - <strong>{endItem}</strong> dari{' '}
        <strong>{total}</strong> tugas
      </Text>

      <div className={styles.controls}>
        <Dropdown
          className={styles.pageSizeDropdown}
          value={`${pageSize} per halaman`}
          selectedOptions={[String(pageSize)]}
          onOptionSelect={(_, data) => {
            const size = Number(data.optionValue);
            if (!isNaN(size) && size > 0) {
              onPageSizeChange(size);
            }
          }}
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <Option key={size} value={String(size)} text={`${size} per halaman`}>
              {`${size} per halaman`}
            </Option>
          ))}
        </Dropdown>

        <div className={styles.paginationButtons}>
          <Button
            appearance="subtle"
            icon={<ChevronLeft16Regular />}
            className={styles.pageButton}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Halaman Sebelumnya"
          >
            Sebelumnya
          </Button>

          <Text size={300} weight="semibold">
            {page} / {Math.max(totalPages, 1)}
          </Text>

          <Button
            appearance="subtle"
            icon={<ChevronRight16Regular />}
            iconPosition="after"
            className={styles.pageButton}
            disabled={page >= totalPages || totalPages === 0}
            onClick={() => onPageChange(page + 1)}
            aria-label="Halaman Selanjutnya"
          >
            Selanjutnya
          </Button>
        </div>
      </div>
    </div>
  );
};
