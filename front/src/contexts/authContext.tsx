/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext ,useEffect ,useState, type PropsWithChildren } from "react";
import type { LoginData, UserResponse } from "../services/authService";
import { loginUser, searchCurrentUser } from "../services/authService";

interface AuthContextData {
  user: UserResponse | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: LoginData) => Promise<UserResponse>;
}

export const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function verificarSessao() {
            try {
                const usuario = await searchCurrentUser();
                setUser(usuario);
            } catch (error) {
                // A sessão não pôde ser confirmada.
                setUser(null);

                if (error instanceof Error) {
                    console.error(
                        "Falha ao verificar a sessão:",
                        error.message
                    );
                } else {
                    console.error("Falha inesperada ao verificar a sessão.");
                }
            } finally {
                setLoading(false);
            }
        }

        verificarSessao();
    }, []);

    
    async function login(data: LoginData): Promise<UserResponse> {
        const user = await loginUser(data);

        setUser(user);
        return user;
    }

    const isAuthenticated = user !== null;

    const value: AuthContextData = {
        user,
        isAuthenticated,
        loading,    
        login,
    };

    return (
        <AuthContext.Provider value={value}>
        {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth deve ser utilizado dentro de um AuthProvider");
  }

  return context;
}
