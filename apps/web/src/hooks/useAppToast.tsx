import { useCallback } from 'react';
import {
  useToastController,
  Toast,
  ToastTitle,
  ToastBody,
} from '@fluentui/react-components';

export const TOASTER_ID = 'app-toaster';

export const useAppToast = () => {
  const { dispatchToast } = useToastController(TOASTER_ID);

  const showSuccess = useCallback(
    (title: string, body?: string) => {
      dispatchToast(
        <Toast>
          <ToastTitle>{title}</ToastTitle>
          {body && <ToastBody>{body}</ToastBody>}
        </Toast>,
        { intent: 'success' }
      );
    },
    [dispatchToast]
  );

  const showError = useCallback(
    (title: string, body?: string) => {
      dispatchToast(
        <Toast>
          <ToastTitle>{title}</ToastTitle>
          {body && <ToastBody>{body}</ToastBody>}
        </Toast>,
        { intent: 'error' }
      );
    },
    [dispatchToast]
  );

  const showInfo = useCallback(
    (title: string, body?: string) => {
      dispatchToast(
        <Toast>
          <ToastTitle>{title}</ToastTitle>
          {body && <ToastBody>{body}</ToastBody>}
        </Toast>,
        { intent: 'info' }
      );
    },
    [dispatchToast]
  );

  return { showSuccess, showError, showInfo };
};
