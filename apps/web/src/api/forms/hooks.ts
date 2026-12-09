import { useAppToast } from "@/hooks";
import type { FormFieldSetting, FormSetting } from '@kitameraki/shared';
import { useMutation, useQuery, useQueryClient, type MutationFunctionContext } from "@tanstack/react-query";
import { formSettingApi } from "./service";
import { formOptions } from "./queryOptions";

export const useFormSettings = () => {
    const queryClient = useQueryClient();
    const query = useQuery(formOptions());
    const { showSuccess, showError } = useAppToast();

    const saveMutation = useMutation({
        mutationKey: ['save-form-settings'],
        mutationFn: (fields: FormFieldSetting[]) => formSettingApi.saveFormSettings(fields),
        onMutate: async (fields: FormFieldSetting[], context: MutationFunctionContext) => {
            await context.client.cancelQueries({ queryKey: formOptions().queryKey });
            const previousFields = context.client.getQueryData(formOptions().queryKey);
            context.client.setQueryData<FormSetting>(formOptions().queryKey, (old) => 
                old ? { ...old, fields } : undefined
            );
            return { previousFields };
        },
        onSettled: () => {
            return queryClient.invalidateQueries({ queryKey: formOptions().queryKey });
        },
        onSuccess: async () => {
            showSuccess(
                'Pengaturan Tersimpan',
                'Konfigurasi formulir dinamis berhasil disimpan ke database.'
            );
        },
        onError: (err, _fields, onMutateResult) => {
            if (onMutateResult?.previousFields) {
                queryClient.setQueryData(
                    formOptions().queryKey,
                    onMutateResult.previousFields
                );
            }
            const message = err instanceof Error ? err.message : 'Gagal menyimpan pengaturan';
            showError("Gagal menyimpan pengaturan", message);
        },
    });

    return {
        formSettings: query.data?.fields ?? [],
        isLoading: query.isPending,
        refetch: query.refetch,
        saveFormSettings: saveMutation.mutateAsync,
        isSaving: saveMutation.isPending,
    };
};