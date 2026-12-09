import { makeStyles, tokens } from "@fluentui/react-components";

export const useTableColumnStyles = makeStyles({
    tableHeader: {
        backgroundColor: tokens.colorNeutralBackground2,
        borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    },
    tableHeaderCell: {
        padding: '12px 16px',
        fontSize: '12px',
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground3,
        letterSpacing: '0.01em',
    },
    thTitle: { width: '260px' },
    thStatus: { width: '130px' },
    thPriority: { width: '110px' },
    thDueDate: { width: '150px' },
    thTags: { width: '160px' },
    thAssignee: { width: '120px' },
    thCustomField: { width: '140px' },
    thActions: { width: '90px', textAlign: 'right' },
});