export interface TenantUser {
    id: string;
    displayName: string | null;
    email: string | null;
}

export interface PaginatedUserDTO {
    items: TenantUser[];
    nextCursor: string | null;
}

export interface TenantUsersParams {
    pageSize?: number;
    cursor?: string;
}