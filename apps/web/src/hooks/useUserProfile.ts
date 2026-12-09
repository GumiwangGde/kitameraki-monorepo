import { DEFAULT_ORG_ID, myPhotoOptions } from "@/api";
import { useMsal } from "@azure/msal-react"
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export const useUserProfile = () => {
    const { accounts } = useMsal();

    const account = accounts[0];
    const fullName = account?.name ?? "";
    const tenantId = account?.tenantId ?? DEFAULT_ORG_ID;

    const query = useQuery(myPhotoOptions(account?.homeAccountId))

    useEffect(() => {
        const objectUrl = query.data;
        return () => {
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [query.data]);

    return { fullName, tenantId, photoUrl: query.data ?? null };
}