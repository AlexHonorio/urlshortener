import { ChevronLeft } from "lucide-react";
import {useAuth} from "../contexts/authContext";
import { useNavigate } from "react-router";




function UserProfile() {
    const navigate = useNavigate();
    const {user,logout} = useAuth();

    if(!user){
        return (
            <div className="min-h-screen bg-[#ccdae0] flex flex-col items-center justify-center">
                <h2 className="text-xl font-semibold text-[#1C2B3E]">
                    Usuário não autenticado.
                </h2>

                <button 
                    onClick={() => navigate("/")}
                    className="mt-4 px-4 py-2 rounded-md bg-[#3C678E] text-white hover:bg-[#1C2B3E]"
                >
                    Voltar
                </button>
            </div>
        );

    }

    async function handleLogout() {
        try {
            await logout();
        } catch (error) {
            console.error("Falha ao realizar o logout", error);

            alert(
                error instanceof Error
                ? error.message : "Não foi possível encerrar a sessão."
            )
        }
    }

    return (
        <div className="min-h-screen bg-[#ccdae0] flex flex-col items-center">

            <header className="w-full h-24 px-20 bg-[#3C678E] text-white flex items-center">

                <button 
                    onClick={() => navigate("/")}
                    className="flex justify-center items-center w-12 h-12 rounded-xl bg-[#1C2B3E] hover:bg-[#294563] transition-colors"
                >
                    <ChevronLeft className="w-12"/>
                </button>

                <h1 className="pl-3 font-fira-sans text-3xl md:text-5xl">
                    Meu perfil
                </h1>

            </header>

            <main className="w-full flex justify-center px-4 py-16">

                <section className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">

                    <div className="flex flex-col items-center mb-8">

                        <div className="w-20 h-20 rounded-full bg-[#3C678E] flex items-center justify-center">

                            <span className="text-4xl text-white font-semibold">
                                {user.userName.charAt(0).toUpperCase()}
                            </span>

                        </div>

                        <h2 className="text-2xl font-semibold text-[#1C2B3E] mt-4">
                            {user.userName}
                        </h2>

                        <p className="text-gray-500 text-sm">
                            Informações da conta
                        </p>

                    </div>


                    <div className="flex flex-col gap-5">

                        <div>

                            <label className="block text-sm font-semibold text-gray-500 mb-1">
                                Nome do usuário
                            </label>

                            <div className="p-3 rounded-md border border-gray-300 text-[#1C2B3E]">
                                {user.userName}
                            </div>

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-gray-500 mb-1">
                                Email
                            </label>

                            <div className="p-3 rounded-md border border-gray-300 text-[#1C2B3E]">
                                {user.userEmail}
                            </div>

                        </div>

                        <div>
                            
                            <label className="block text-sm font-semibold text-gray-500 mb-1">
                                Identificador da conta
                            </label>

                            <div className="p-3 rounded-md border border-gray-300 text-[#1C2B3E]">
                                {user.userId}
                            </div>

                        </div>


                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full
                        mt-8 
                        bg-red-600 
                        hover:bg-red-700 
                        text-white
                        font-semibold
                        py-3
                        px-4
                        rounded-lg
                        transition-colors"
                    >
                        Sair
                    </button>

                </section>  

            </main>

        </div>
    );

}

export default UserProfile;