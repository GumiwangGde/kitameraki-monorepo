import { queryOptions } from "@tanstack/react-query";
import { formSettingApi } from "./service";

export const formSettingKeys = {
    all: ['form-settings'] as const,
};

export const formOptions = () => {
    return queryOptions({
        queryKey: formSettingKeys.all,
        queryFn: ({ signal }) => formSettingApi.getFormSettings(undefined, signal),
        staleTime: 5 * 60 * 1000,
    });
}