import { appTokens } from "@/styles";
import { makeStyles, tokens } from "@fluentui/react-components";

export const useTaskFiltersStyles = makeStyles({
    container: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '12px 16px',
        backgroundColor: tokens.colorNeutralBackground1,
        borderRadius: appTokens.radii.card,
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        boxShadow: appTokens.shadows.card,
    },
    createButton: {
        marginLeft: 'auto',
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
        '@media (max-width: 768px)': {
            width: '100%',
        },
    },
});