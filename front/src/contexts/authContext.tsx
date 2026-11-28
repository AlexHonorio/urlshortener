import { createContext, useContext ,useEffect ,useState, type PropsWithChildren } from "react";
import type { UserResponse } from "../services/authService";
import { searchCurrentUser } from "../services/authService";

interface AuthContextData {
  user: UserResponse | null;
  isAuthenticated: boolean;
  loading: boolean;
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

                console.error("Erro ao verificar sessão:", error);
                setUser(null);

            } finally {
                setLoading(false);
            }
        }

            verificarSessao();
    },  []);

    const isAuthenticated = user !== null;

    const value: AuthContextData = {
        user,
        isAuthenticated,
        loading,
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
