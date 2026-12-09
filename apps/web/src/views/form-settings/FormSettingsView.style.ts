import { appTokens } from "@/styles";
import { makeStyles, tokens } from "@fluentui/react-components";

export const useFormSettingsViewStyle = makeStyles({
    container: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100%',
        backgroundColor: tokens.colorNeutralBackground2,
        color: tokens.colorNeutralForeground1,
        fontFamily: tokens.fontFamilyBase,
    },
    content: {
        flexGrow: 1,
        maxWidth: '1360px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: '24px 32px',
        display: 'flex',
        flexDirection: 'column',
        rowGap: '20px',
        '@media (max-width: 768px)': {
            padding: '16px',
            rowGap: '16px',
        },
    },
    headerSection: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        rowGap: '8px',
    },
    titleGroup: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: '4px',
    },
    subtitle: {
        color: tokens.colorNeutralForeground3,
    },
    builderLayout: {
        display: 'grid',
        gridTemplateColumns: '260px 1fr 320px',
        gap: '20px',
        alignItems: 'start',
        '@media (max-width: 1100px)': {
            gridTemplateColumns: '1fr',
        },
    },
    loadingContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '96px 24px',
    },
    dragOverlayCard: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 16px',
        borderRadius: appTokens.radii.control,
        border: `2px solid ${appTokens.colors.brand}`,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow16,
        cursor: 'grabbing',
    },
    dragOverlayCanvasCard: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '12px 16px',
        borderRadius: appTokens.radii.control,
        border: `2px solid ${appTokens.colors.brand}`,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow16,
        cursor: 'grabbing',
        minWidth: '240px',
    },
});