import {
  Title3,
  Text,
  Spinner,
  Button,
  Avatar,
  Card,
} from '@fluentui/react-components';
import { useTenantUsers } from '@/api/graph';
import { useUerViewStyles } from './UsersView.style';

export const UsersView = () => {
  const styles = useUerViewStyles();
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
    <div className={styles.container}>
      <main className={styles.content}>
        <div className={styles.header}>
          <Title3>Anggota Tenant</Title3>
          <Text size={300} className={styles.subtitle}>
            Daftar akun pengguna dalam organisasi Microsoft Entra Anda.
          </Text>
        </div>

        {isLoading ? (
          <div className={styles.stateBox}>
            <Spinner size="large" label="Memuat daftar anggota..." />
          </div>
        ) : isError ? (
          <div className={styles.stateBox}>
            <Text weight="semibold">Gagal Memuat Anggota</Text>
            <Text size={300} className={styles.subtitle}>
              {errorMessage || 'Terjadi kesalahan saat mengambil data anggota.'}
            </Text>
            <Button appearance="primary" onClick={() => refetch()}>
              Coba Lagi
            </Button>
          </div>
        ) : users.length === 0 ? (
          <div className={styles.stateBox}>
            <Text weight="semibold">Tidak Ada Anggota</Text>
            <Text size={300} className={styles.subtitle}>
              Belum ada akun pengguna yang ditemukan di tenant ini.
            </Text>
          </div>
        ) : (
          <>
            <div className={styles.list}>
              {users.map((user) => {
                const displayName = user.displayName?.trim() || 'Nama tidak tersedia';
                const email = user.email?.trim() || 'Email tidak tersedia';

                return (
                  <Card key={user.id} className={styles.userCard}>
                    <Avatar name={displayName} size={36} />
                    <div className={styles.userInfo}>
                      <Text weight="semibold" size={300}>
                        {displayName}
                      </Text>
                      <Text size={200} className={styles.emailText}>
                        {email}
                      </Text>
                    </div>
                  </Card>
                );
              })}
            </div>

            {hasNextPage && (
              <div className={styles.loadMoreRow}>
                <Button
                  appearance="secondary"
                  disabled={isFetchingNextPage}
                  onClick={() => fetchNextPage()}
                >
                  {isFetchingNextPage ? 'Memuat...' : 'Muat Lebih Banyak'}
                </Button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};