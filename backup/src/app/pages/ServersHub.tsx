import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Server, Gem, PlusSquare, Lock } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export function ServersHub() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const hubOptions = [
    {
      title: "Dashboard",
      description: "Métricas de desempenho, uso de CPU/RAM e status global das suas instâncias.",
      icon: LayoutDashboard,
      link: "/meus-servidores/dashboard",
    },
    {
      title: "Lista de Servidores",
      description: "Gerencie, ligue, desligue e acesse o console individual de cada um dos seus servidores ativos.",
      icon: Server,
      link: "/meus-servidores/lista",
    },
    {
      title: "Planos Ativos",
      description: "Consulte os detalhes da sua assinatura atual, faturas e limites disponíveis de slots.",
      icon: Gem,
      link: "/meus-servidores/plan",
    },
    {
      title: "Criar Novo Servidor",
      description: "Configure e dê vida a um novo servidor em poucos cliques.",
      icon: PlusSquare,
      link: "/meus-servidores/criar",
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    if (!isAuthenticated) {
      e.preventDefault();
      navigate("/login");
    }
  };

  return (
    <div className="min-h-full bg-[#313338] p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-black text-[#F2F3F5] tracking-tight">Visão Geral</h1>
          <p className="text-[#B5BAC1] mt-2">Bem-vindo à sua central de comando.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hubOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <Link
                key={index}
                to={option.link}
                onClick={(e) => handleLinkClick(e, option.link)}
                className="group relative flex flex-col items-center justify-center text-center bg-[#1E1F22] border-2 border-transparent rounded-2xl p-8 aspect-square hover:-translate-y-1 hover:bg-[#2B2D31] hover:border-[#5865F2] transition-all duration-200 shadow-sm overflow-hidden"
              >
                {!isAuthenticated && (
                  <div className="absolute inset-0 bg-[#1E1F22]/80 backdrop-blur-[1px] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                    <Lock className="w-8 h-8 text-[#F2F3F5] mb-2" />
                    <span className="text-[#F2F3F5] font-medium text-sm">Requer Login</span>
                  </div>
                )}
                <div className="mb-6 text-[#949BA4] group-hover:text-[#5865F2] transition-colors duration-200">
                  <Icon size={48} strokeWidth={1.5} />
                </div>
                <h2 className="text-xl font-bold text-[#F2F3F5] mb-2">{option.title}</h2>
                <p className="text-sm text-[#B5BAC1] px-4 leading-relaxed font-light">
                  {option.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
