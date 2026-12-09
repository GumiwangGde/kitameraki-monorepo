// src/components/tasks/table/TableRow.style.ts
import { makeStyles, tokens } from '@fluentui/react-components';

export const useTableRowStyles = makeStyles({
  tableRow: {
    transition: 'background-color 120ms ease',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  tableCell: {
    padding: '14px 16px',
    fontSize: tokens.fontSizeBase300,
  },
  taskTitle: {
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  taskDescription: {
    color: tokens.colorNeutralForeground3,
    fontSize: '12px',
    lineHeight: '16px',
    marginTop: '2px',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    maxWidth: '380px',
  },
  tagList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
    maxWidth: '220px',
  },
  tagBadge: {
    borderRadius: '8px',
    fontSize: '11px',
    fontWeight: tokens.fontWeightMedium,
  },
  statusButton: {
    padding: 0,
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    borderRadius: '20px',
    display: 'inline-flex',
    transition: 'transform 120ms ease, opacity 120ms ease',
    ':hover': {
      opacity: 0.85,
      transform: 'scale(1.02)',
    },
    ':active': {
      transform: 'scale(0.97)',
    },
  },
  actionCell: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '4px',
  },
  actionButton: {
    width: '32px',
    height: '32px',
    minWidth: '32px',
    borderRadius: '8px',
    padding: 0,
    border: 'none',
    color: tokens.colorNeutralForeground2,
    transition: 'all 120ms ease',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      color: tokens.colorNeutralForeground1,
    },
    ':active': {
      transform: 'scale(0.95)',
    },
  },
  deleteButton: {
    width: '32px',
    height: '32px',
    minWidth: '32px',
    borderRadius: '8px',
    padding: 0,
    border: 'none',
    color: tokens.colorNeutralForeground2,
    transition: 'all 120ms ease',
    ':hover': {
      backgroundColor: tokens.colorPaletteRedBackground1,
      color: tokens.colorPaletteRedForeground1,
    },
    ':active': {
      transform: 'scale(0.95)',
    },
  },
  dateCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
  },
  dateNormal: {
    color: tokens.colorNeutralForeground2,
  },
  dateOverdue: {
    color: tokens.colorPaletteRedForeground1,
    fontWeight: tokens.fontWeightSemibold,
  },
  dateIcon: {
    color: tokens.colorNeutralForeground3,
  },
  emptyDash: {
    color: tokens.colorNeutralForeground4,
  },
  emailLink: {
    color: tokens.colorBrandForegroundLink,
  },
});