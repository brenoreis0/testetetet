import React from "react";
import { InnerPageHeader } from "../components/InnerPageHeader";
import { Cpu, Server, HardDrive, Activity, AlertCircle, Info, Database } from "lucide-react";

export function Dashboard() {
  // Mock Metrics
  const metrics = {
    servers: { active: 3, inactive: 1, total: 4 },
    cpu: { used: 45, status: 'normal' },
    ram: { used: 12.5, total: 16, status: 'warning' },
    storage: { used: 120, total: 500, status: 'normal' },
  };

  const topServers = [
    { name: "RedM Roleplay Principal", cpu: 85, ram: 75, storage: 40 },
    { name: "Survival Épico", cpu: 45, ram: 50, storage: 20 },
    { name: "Terraria Master", cpu: 95, ram: 90, storage: 60 },
  ];

  const recentLogs = [
    { id: 1, type: 'info', message: "Servidor 'Survival Épico' iniciado há 2 horas", time: "2 horas atrás" },
    { id: 2, type: 'alert', message: "Alerta: CPU atingiu 95% no servidor 'Terraria Master'", time: "4 horas atrás" },
    { id: 3, type: 'info', message: "Backup automático concluído para 'RedM Roleplay Principal'", time: "Ontem às 23:00" },
    { id: 4, type: 'warning', message: "Uso de RAM elevado (75%) em 'RedM Roleplay Principal'", time: "Ontem às 21:15" },
  ];

  const getStatusColor = (usage: number) => {
    if (usage >= 95) return "bg-[#DA373C]";
    if (usage >= 80) return "bg-[#F0B232]";
    return "bg-[#5865F2]";
  };

  return (
    <div className="space-y-6">
      <InnerPageHeader />
      
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#F2F3F5] tracking-tight">Monitoramento Global</h1>
        <p className="text-sm text-[#B5BAC1] mt-1">Acompanhe o consumo de recursos e a saúde da sua frota de servidores.</p>
      </div>

      {/* Top Row: Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1E1F22] rounded-xl p-6 border border-white/5 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#5865F2]/20 flex items-center justify-center text-[#5865F2]">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#B5BAC1]">Servidores Ativos</p>
              <h3 className="text-2xl font-bold text-[#F2F3F5]">{metrics.servers.active} <span className="text-sm text-[#B5BAC1] font-normal">/ {metrics.servers.total} totais</span></h3>
            </div>
          </div>
        </div>

        <div className="bg-[#1E1F22] rounded-xl p-6 border border-white/5 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#5865F2]/20 flex items-center justify-center text-[#5865F2]">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#B5BAC1]">Uso Total de CPU</p>
              <h3 className="text-2xl font-bold text-[#F2F3F5]">{metrics.cpu.used}%</h3>
            </div>
          </div>
        </div>

        <div className="bg-[#1E1F22] rounded-xl p-6 border border-white/5 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#F0B232]/20 flex items-center justify-center text-[#F0B232]">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#B5BAC1]">Uso Total de RAM</p>
              <h3 className="text-2xl font-bold text-[#F2F3F5]">{metrics.ram.used}GB <span className="text-sm text-[#B5BAC1] font-normal">/ {metrics.ram.total}GB</span></h3>
            </div>
          </div>
        </div>

        <div className="bg-[#1E1F22] rounded-xl p-6 border border-white/5 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#23A559]/20 flex items-center justify-center text-[#23A559]">
              <HardDrive className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#B5BAC1]">Armazenamento Total</p>
              <h3 className="text-2xl font-bold text-[#F2F3F5]">{metrics.storage.used}GB <span className="text-sm text-[#B5BAC1] font-normal">/ {metrics.storage.total}GB</span></h3>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Progress Bars */}
      <div className="bg-[#1E1F22] rounded-xl border border-white/5 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#F2F3F5] mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#5865F2]" />
          Consumo por Servidor (Top 3)
        </h2>
        <div className="space-y-6">
          {topServers.map((server, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#F2F3F5]">{server.name}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-[#B5BAC1]">
                    <span>CPU</span>
                    <span>{server.cpu}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#2B2D31] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${getStatusColor(server.cpu)}`} style={{ width: `${server.cpu}%` }}></div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-[#B5BAC1]">
                    <span>RAM</span>
                    <span>{server.ram}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#2B2D31] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${getStatusColor(server.ram)}`} style={{ width: `${server.ram}%` }}></div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-[#B5BAC1]">
                    <span>Armazenamento</span>
                    <span>{server.storage}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#2B2D31] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${getStatusColor(server.storage)}`} style={{ width: `${server.storage}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: Recent Activities */}
      <div className="bg-[#1E1F22] rounded-xl border border-white/5 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#F2F3F5] mb-6 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-[#F0B232]" />
          Atividades Recentes e Alertas
        </h2>
        <div className="space-y-4">
          {recentLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-4 p-4 rounded-lg bg-[#2B2D31]/50 border border-white/5">
              <div className="mt-0.5">
                {log.type === 'alert' && <AlertCircle className="w-5 h-5 text-[#DA373C]" />}
                {log.type === 'warning' && <AlertCircle className="w-5 h-5 text-[#F0B232]" />}
                {log.type === 'info' && <Info className="w-5 h-5 text-[#5865F2]" />}
              </div>
              <div className="flex-1">
                <p className="text-[#F2F3F5] font-medium text-sm">{log.message}</p>
                <p className="text-[#B5BAC1] text-xs mt-1">{log.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
