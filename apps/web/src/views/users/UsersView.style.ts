import { makeStyles, tokens } from "@fluentui/react-components";

export const useUerViewStyles = makeStyles({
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
        maxWidth: '960px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
        padding: '24px 32px',
        display: 'flex',
        flexDirection: 'column',
        rowGap: '20px',
    },
    header: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: '4px',
    },
    subtitle: {
        color: tokens.colorNeutralForeground3,
    },
    stateBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        rowGap: '12px',
        padding: '64px 24px',
        textAlign: 'center',
    },
    list: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '12px',
    },
    userCard: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 16px',
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
    },
    emailText: {
        color: tokens.colorNeutralForeground3,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    loadMoreRow: {
        display: 'flex',
        justifyContent: 'center',
        paddingTop: '8px',
    },
});