import { useTenantUsers } from "@/api";
import { Button, Dropdown, Field, Option, Spinner, Text } from "@fluentui/react-components";

interface AssigneeFieldProps {
    assigneeId: string | null;
    assigneeName: string | null;
    onChange: (assigneeId: string | null, assigneeName: string | null) => void;
}

export const AssigneeField = ({
    assigneeId,
    assigneeName,
    onChange,
}: AssigneeFieldProps) => {
    const {
        users,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        errorMessage,
        refetch,
    } = useTenantUsers(10);

    return (
        <Field label="Penerima Tugas (Assignee)">
            {isLoading ? (
                <Spinner size="tiny" label="Memuat daftar anggota..." />
            ) : isError ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Text size={200}>{errorMessage || 'Gagal memuat anggota.'}</Text>
                    <Button size="small" onClick={() => refetch()}>
                        Coba Lagi
                    </Button>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Dropdown
                        value={assigneeName || 'Belum Ditugaskan'}
                        selectedOptions={[assigneeId ?? '']}
                        onOptionSelect={(_, data) => {
                            const selectedId = data.optionValue || null;
                            const selectedUser = users.find((u) => u.id === selectedId);
                            onChange(
                                selectedId,
                                selectedId
                                    ? selectedUser?.displayName || selectedUser?.email || assigneeName
                                    : null
                            );
                        }}
                    >
                        <Option value="">Belum Ditugaskan</Option>
                        {assigneeId && !users.some((u) => u.id === assigneeId) && (
                            <Option value={assigneeId} text={assigneeName || assigneeId}>
                                {assigneeName || assigneeId}
                            </Option>
                        )}
                        {users.map((user) => {
                            const label = user.displayName?.trim() || user.email?.trim() || user.id;
                            return (
                                <Option key={user.id} value={user.id} text={label}>
                                    {label} {user.email ? `(${user.email})` : ''}
                                </Option>
                            );
                        })}
                    </Dropdown>
                    {users.length === 0 && (
                        <Text size={200}>Tidak ada anggota tenant tersedia.</Text>
                    )}
                    {hasNextPage && (
                        <Button
                            type="button"
                            size="small"
                            appearance="subtle"
                            disabled={isFetchingNextPage}
                            onClick={() => fetchNextPage()}
                        >
                            {isFetchingNextPage ? 'Memuat...' : 'Muat Lebih Banyak Anggota'}
                        </Button>
                    )}
                </div>
            )}
        </Field>
    );
};