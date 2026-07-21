import {
    createContext,
    useContext,
    useMemo,
    useState
} from 'react';

const AuthContext = createContext(null);

/*
 * Decode the payload section of the JWT.
 */
function decodeToken(token) {
    try {
        const payloadPart = token.split('.')[1];

        if (!payloadPart) {
            return {};
        }

        let base64 = payloadPart
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        while (base64.length % 4 !== 0) {
            base64 += '=';
        }

        const decodedPayload = window.atob(base64);

        return JSON.parse(decodedPayload);
    } catch (error) {
        console.error('Could not decode JWT:', error);
        return {};
    }
}

export function AuthProvider({ children }) {
    const [token, setTokenState] = useState(() =>
        localStorage.getItem('token')
    );

    const setToken = (newToken) => {
        if (newToken) {
            localStorage.setItem('token', newToken);
            setTokenState(newToken);
        } else {
            localStorage.removeItem('token');
            setTokenState(null);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setTokenState(null);
    };

    const payload = useMemo(() => {
        if (!token) {
            return {};
        }

        return decodeToken(token);
    }, [token]);

    const authorityInformation =
        payload.scope ??
        payload.authorities ??
        payload.roles ??
        payload.role ??
        '';

    const isAdmin = useMemo(() => {
        if (Array.isArray(authorityInformation)) {
            return (
                authorityInformation.includes('ADMIN') ||
                authorityInformation.includes('ROLE_ADMIN')
            );
        }

        const authorities = String(
            authorityInformation
        ).split(/[,\s]+/);

        return (
            authorities.includes('ADMIN') ||
            authorities.includes('ROLE_ADMIN')
        );
    }, [authorityInformation]);

    const value = useMemo(
        () => ({
            token,
            setToken,
            logout,
            payload,
            isAdmin
        }),
        [token, payload, isAdmin]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used inside AuthProvider'
        );
    }

    return context;
}