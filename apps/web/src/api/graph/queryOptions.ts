import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { graphService } from "./service";

const graphKey = {
    all: ['graph'] as const,
    users: (pageSize: number) => [...graphKey.all, 'users', pageSize] as const,
    mePhoto: (accountId?: string) => [...graphKey.all, 'me-photo', accountId] as const,
}

export const TenantUserInfiniteOptions = (pageSize = 10) => 
    infiniteQueryOptions({
        queryKey: graphKey.users(pageSize),
        queryFn: ({ pageParam, signal }) => 
            graphService.getTenantUser({ pageSize, cursor: pageParam }, signal),
        initialPageParam: undefined as string | undefined,
        getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
        staleTime: 5 * 6 * 1000
    });

export const myPhotoOptions = (accountId?: string) => 
    queryOptions({
        queryKey: graphKey.mePhoto(accountId),
        queryFn: ({ signal }) => graphService.getMyPhoto(signal),
        enabled: !!accountId,
        staleTime: 5 * 6 * 1000               
    })