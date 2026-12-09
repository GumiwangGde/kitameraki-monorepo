import { makeStyles, tokens } from "@fluentui/react-components";

export const useLoginViewStyles = makeStyles({
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: tokens.colorNeutralBackground2,
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '36px',
        backgroundColor: tokens.colorNeutralBackground1,
        borderRadius: '12px',
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        boxShadow: tokens.shadow16,
        gap: '16px',
        maxWidth: '400px',
        textAlign: 'center',
    },
    title: {
        fontSize: '600',
        fontWeight: 'bold',
    },
    description: {
        fontSize: '300',
        color: tokens.colorBrandBackgroundSelected,
        textAlign: 'center',
    }
})