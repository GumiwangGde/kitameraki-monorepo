import { loginRequest } from "@/authConfig";
import { useMsal } from "@azure/msal-react";
import { Button, Text } from "@fluentui/react-components";
import { useLoginViewStyles } from "./LoginView.style";

export const LoginView = () => {
    const { instance } = useMsal();
    const styles = useLoginViewStyles();

    const handleLogin = () => {
        instance.loginRedirect(loginRequest).catch((error) => {
            console.error('Login Error: ', error);
        });
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <Text className={styles.title}>Task Management</Text>
                <Text className={styles.description}>
                    Silakan masuk menggunakan akun Microsoft organisasi Anda untuk melanjutkan
                </Text>
                <Button appearance="primary" size="large" onClick={handleLogin}>
                    Masuk dengan Akun Microsoft
                </Button>
            </div>
        </div>
    )
}