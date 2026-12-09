import { makeStyles, tokens } from "@fluentui/react-components";

export const useTaskListViewStyles = makeStyles({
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
        maxWidth: '1280px',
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
});