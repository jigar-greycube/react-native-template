import React, { createContext, useEffect, useState } from "react";
import * as AuthSession from "expo-auth-session";
import * as SecureStore from "expo-secure-store";
import {
    BASE_URI,
    OAUTH_CLIENT_ID,
    REDIRECT_URL_SCHEME,
    SECURE_AUTH_STATE_KEY,
} from "../data/constants";

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(null);
    const [refreshToken, setRefreshToken] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userInfo, setUserInfo] = useState(null);

    const redirectUri = AuthSession.makeRedirectUri({
        scheme: REDIRECT_URL_SCHEME,
        path: "auth",
    });

    const [request, response, promptAsync] = AuthSession.useAuthRequest(
        {
            clientId: OAUTH_CLIENT_ID,
            redirectUri,
            responseType: "code",
            scopes: ["all"],
            usePKCE: false,
        },
        {
            authorizationEndpoint: `${BASE_URI}/api/method/frappe.integrations.oauth2.authorize`,
            tokenEndpoint: `${BASE_URI}/api/method/frappe.integrations.oauth2.get_token`,
        }
    );

    const fetchUserInfo = async (token) => {
        if (!token) return;

        try {
            const res = await fetch(
                `${BASE_URI}/api/method/frappe.integrations.oauth2.openid_profile`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await res.json();
            if (!res.ok) {
                throw data;
            }

            setUserInfo(data);
        } catch (err) {
            console.error("Failed to fetch user info", err);
        }
    };

    const logout = async () => {
        await SecureStore.deleteItemAsync(SECURE_AUTH_STATE_KEY);
        setAccessToken(null);
        setRefreshToken(null);
        setUserInfo(null);
        setIsAuthenticated(false);
    };

    const refreshAccessTokenAsync = async () => {
        if (!refreshToken) return logout();

        try {
            const res = await AuthSession.refreshAsync(
                { refreshToken },
                {
                    tokenEndpoint: `${BASE_URI}/api/method/frappe.integrations.oauth2.get_token`,
                }
            );

            await SecureStore.setItemAsync(
                SECURE_AUTH_STATE_KEY,
                JSON.stringify(res)
            );

            setAccessToken(res.accessToken);
            setRefreshToken(res.refreshToken);
            setIsAuthenticated(true);

            fetchUserInfo(res.accessToken);
        } catch (err) {
            console.error("Token refresh failed", err);
            logout();
        }
    };

    useEffect(() => {
        const initAuth = async () => {
            const stored = await SecureStore.getItemAsync(
                SECURE_AUTH_STATE_KEY
            );

            if (stored) {
                const parsed = JSON.parse(stored);
                setAccessToken(parsed.accessToken);
                setRefreshToken(parsed.refreshToken);
                setIsAuthenticated(true);
                fetchUserInfo(parsed.accessToken);
                return;
            }

            if (response?.type === "success") {
                try {
                    const res = await AuthSession.exchangeCodeAsync(
                        {
                            clientId: OAUTH_CLIENT_ID,
                            code: response.params.code,
                            redirectUri,
                        },
                        {
                            tokenEndpoint: `${BASE_URI}/api/method/frappe.integrations.oauth2.get_token`,
                        }
                    );

                    await SecureStore.setItemAsync(
                        SECURE_AUTH_STATE_KEY,
                        JSON.stringify(res)
                    );

                    setAccessToken(res.accessToken);
                    setRefreshToken(res.refreshToken);
                    setIsAuthenticated(true);
                    fetchUserInfo(res.accessToken);
                } catch (err) {
                    console.error("OAuth exchange failed", err);
                }
            }
        };

        initAuth();
    }, [response]);

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                refreshToken,
                isAuthenticated,
                userInfo,
                request,
                promptAsync,
                logout,
                refreshAccessTokenAsync,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
