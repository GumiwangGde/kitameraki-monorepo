import { appTokens } from "@/styles";
import { makeStyles, tokens } from "@fluentui/react-components";

export const useTableStyles = makeStyles({
  tableContainer: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: appTokens.radii.table,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxShadow: appTokens.shadows.card,
    overflowX: 'auto',
    overflowY: 'hidden',
  },
  table: {
    width: '100%',
    minWidth: '850px',
    tableLayout: 'fixed',
  },
  stateTextError: {
    color: tokens.colorPaletteRedForeground1,
  },
  stateTextDesc: {
    color: tokens.colorNeutralForeground3,
    maxWidth: '440px',
  },
  stateIconEmpty: {
    fontSize: '48px',
    color: tokens.colorNeutralForeground4,
  },
  stateButton: {
    marginTop: '8px',
  },
  stateResetButton: {
    marginTop: '8px',
    height: '36px',
    borderRadius: appTokens.radii.control,
  },
  stateContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '64px 24px',
    gap: '12px',
    textAlign: 'center',
  },
  stateIconError: {
    fontSize: '48px',
    color: tokens.colorPaletteRedForeground1,
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '64px 24px',
    gap: '16px',
  },
  createButton: {
    height: '36px',
    padding: '0 16px',
    backgroundColor: appTokens.colors.brand,
    color: '#ffffff',
    borderRadius: appTokens.radii.control,
    border: 'none',
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase300,
    boxShadow: appTokens.shadows.brandButton,
    transition: appTokens.transitions.interactive,
    ':hover': {
      backgroundColor: appTokens.colors.brandHover,
      color: '#ffffff',
      boxShadow: appTokens.shadows.brandButtonHover,
    },
    ':active': {
      backgroundColor: appTokens.colors.brandPressed,
      color: '#ffffff',
      transform: 'scale(0.98)',
    },
  },
});