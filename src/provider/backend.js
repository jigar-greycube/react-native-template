import React, { createContext, useContext } from "react";
import {
    FrappeProvider as SDKProvider,
    useFrappeCall,
    useFrappeGetDoc,
    useFrappeGetDocList,
    useFrappeAuth,
} from "frappe-react-sdk";
import { AuthContext } from "./auth";
import { BASE_URI } from "../data/constants";

const FrappeContext = createContext(null);

const FrappeProvider = ({ children }) => {
    const { accessToken } = useContext(AuthContext);

    return (
        <SDKProvider
            url={BASE_URI}
            tokenParams={{
                useToken: true,
                type: "Bearer",
                token: () => accessToken,
            }}
        >
            <FrappeContext.Provider
                value={{
                    useCall: useFrappeCall,
                    useGetDoc: useFrappeGetDoc,
                    useGetDocList: useFrappeGetDocList,
                    useAuth: useFrappeAuth,
                }}
            >
                {children}
            </FrappeContext.Provider>
        </SDKProvider>
    );
};

export const useFrappe = () => useContext(FrappeContext);
export { FrappeProvider };
