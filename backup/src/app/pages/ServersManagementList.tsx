import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { InnerPageHeader } from "../components/InnerPageHeader";
import { Play, Square, RotateCw, ServerOff, Settings } from "lucide-react";

export function ServersManagementList() {
  const currentUser = { id: 'user123', name: 'Admin' };
  const navigate = useNavigate();
  
  const mockServers = [
    {
      id: '1',
      ownerId: 'user123',
      name: 'RedM Roleplay Principal',
      ip: '192.168.1.100:30120',
      status: 'Online',
      ramUsed: 4.2,
      ramTotal: 8,
      cpuPct: 52
    },
    {
      id: '2',
      ownerId: 'other456',
      name: 'Minecraft Vanilla',
      ip: 'mc.myserver.com',
      status: 'Offline',
      ramUsed: 0,
      ramTotal: 4,
      cpuPct: 0
    },
    {
      id: '3',
      ownerId: 'user123',
      name: 'Terraria Master Mode',
      ip: 'tr.myserver.com:7777',
      status: 'Offline',
      ramUsed: 0,
      ramTotal: 2,
      cpuPct: 0
    }
  ];

  const myServers = mockServers.filter(server => server.ownerId === currentUser.id);

  return (
    <div className="space-y-6">
      <InnerPageHeader title="Seus Servidores" />
      
      {myServers.length === 0 ? (
        <div className="bg-[#1E1F22] border border-white/5 rounded-xl flex flex-col items-center justify-center min-h-[400px] text-center p-6 shadow-sm">
          <div className="w-20 h-20 bg-[#2B2D31] rounded-full flex items-center justify-center mb-6">
            <ServerOff className="w-10 h-10 text-[#B5BAC1]" />
          </div>
          <h3 className="text-xl font-bold text-[#F2F3F5] mb-2">Você ainda não possui nenhum servidor</h3>
          <p className="text-[#B5BAC1] max-w-md mb-8">
            Crie seu primeiro servidor agora mesmo e comece a jogar com seus amigos em questão de minutos.
          </p>
          <Link 
            to="/meus-servidores/criar" 
            className="flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white px-6 py-3 rounded-lg font-medium transition shadow-md hover:-translate-y-0.5"
          >
            Criar meu primeiro servidor
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myServers.map((server) => (
            <div key={server.id} onClick={() => navigate(`/dashboard/server/${server.id}`)} className="bg-[#1E1F22] border border-white/5 rounded-xl p-6 shadow-sm hover:-translate-y-1 transition-all duration-200 group relative cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#F2F3F5] group-hover:text-[#5865F2] transition-colors">{server.name}</h3>
                  <p className="text-sm text-[#B5BAC1] mt-1">{server.ip}</p>
                </div>
                {server.status === 'Online' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#23A559]/10 text-[#23A559] border border-[#23A559]/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#23A559] shadow-[0_0_8px_rgba(35,165,89,0.5)]"></div> Online
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#DA373C]/10 text-[#DA373C] border border-[#DA373C]/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#DA373C]"></div> Offline
                  </span>
                )}
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-[#949BA4]">RAM: {server.ramUsed}GB / {server.ramTotal}GB</span>
                  <div className="w-full h-1.5 bg-[#2B2D31] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#5865F2]" 
                      style={{ width: `${(server.ramUsed / server.ramTotal) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                <button onClick={(e) => e.stopPropagation()} className="flex-1 flex justify-center items-center gap-2 p-2 text-[#23A559] bg-[#23A559]/10 hover:bg-[#23A559]/20 rounded-md transition font-medium text-sm" title="Iniciar">
                  <Play className="w-4 h-4" />
                </button>
                <button onClick={(e) => e.stopPropagation()} className="flex-1 flex justify-center items-center gap-2 p-2 text-[#5865F2] bg-[#5865F2]/10 hover:bg-[#5865F2]/20 rounded-md transition font-medium text-sm" title="Reiniciar">
                  <RotateCw className="w-4 h-4" />
                </button>
                <button 
                  className={`flex-1 flex justify-center items-center gap-2 p-2 rounded-md transition font-medium text-sm ${server.status === 'Online' ? 'text-[#DA373C] bg-[#DA373C]/10 hover:bg-[#DA373C]/20' : 'text-[#80848E] bg-white/5 cursor-not-allowed hover:bg-white/10'}`} 
                  title="Parar"
                >
                  <Square className="w-4 h-4" />
                </button>
                <Link onClick={(e) => e.stopPropagation()} to={`/dashboard/server/${server.id}`} className="flex justify-center items-center gap-2 p-2 text-[#949BA4] bg-white/5 hover:bg-[#2B2D31] hover:text-[#F2F3F5] rounded-md transition" title="Configurações">
                  <Settings className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
