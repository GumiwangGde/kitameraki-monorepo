import { useInfiniteQuery } from "@tanstack/react-query";
import { TenantUserInfiniteOptions } from "./queryOptions";

export const useTenantUsers = (pageSize = 10) => {
    const query = useInfiniteQuery(TenantUserInfiniteOptions(pageSize));
    const users = query.data?.pages.flatMap((page) => page.items) ?? [];
    const error = query.error;

    return {
        users,
        fetchNextPage: query.fetchNextPage,
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        isLoading: query.isPending,
        isError: query.isError,
        errorMessage:
            error instanceof Error
                ? error.message
                : error
                    ? 'Gagal memuat daftar anggota.'
                    : null,
        refetch: query.refetch,
    };
}