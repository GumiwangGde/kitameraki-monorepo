import type { ApiResponse } from "@kitameraki/shared";
import type { PaginatedUserDTO, TenantUsersParams } from "@/types"; 
import { apiClient } from "../common/client";
import { ApiError } from "../common/errors";

export const graphService = {
    async getTenantUser(
        params?: TenantUsersParams,
        signal?: AbortSignal
    ): Promise<PaginatedUserDTO> {
        const response = await apiClient.get<ApiResponse<PaginatedUserDTO>>(
            'graph/users',
            {
                params: {
                    pageSize: params?.pageSize ?? 10,
                    ...(params?.cursor ? { cursor: params.cursor } : {})
                },
                signal
            }
        );

        return response.data.data
    },

    async getMyPhoto(signal?: AbortSignal): Promise<string | null> {
        try {
            const response = await apiClient.get<Blob>('/graph/me/photo', { responseType: 'blob', signal });

            if (response.status === 204 || response.data.size === 0) return null;

            return URL.createObjectURL(response.data);
        } catch (err) {
            if (err instanceof ApiError && err.statusCode === 404) {
                return null;
            }
            throw err;
        }
    }
}