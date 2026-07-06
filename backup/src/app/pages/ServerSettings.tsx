import React, { useState } from "react";
import { InnerPageHeader } from "../components/InnerPageHeader";
import { Save, Image as ImageIcon, Shield, Globe, Lock, Clock, HardDrive, MessageSquare, Instagram, Youtube, Facebook, Twitch } from "lucide-react";
import { clsx } from "clsx";

export function ServerSettings() {
  const [isPublic, setIsPublic] = useState(true);
  const [autoStart, setAutoStart] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);

  return (
    <div className="space-y-6">
      <InnerPageHeader />
      <div>
        <h1 className="text-2xl font-bold text-[#F2F3F5] tracking-tight">Configurações do Servidor</h1>
        <p className="text-sm text-[#B5BAC1]">Gerencie os detalhes e preferências do seu servidor.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Informações Básicas */}
          <div className="bg-[#1E1F22] border border-white/5 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#F2F3F5] border-b border-white/5 pb-4">Informações Básicas</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">Nome do Servidor</label>
                <input 
                  type="text" 
                  defaultValue="RedM Roleplay Principal"
                  className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">Descrição</label>
                <textarea 
                  rows={4}
                  defaultValue="Servidor de Roleplay sério focado em imersão e economia real."
                  className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">Mensagem Inicial (MOTD)</label>
                <input 
                  type="text" 
                  defaultValue="Bem-vindo ao melhor servidor de RedM!"
                  className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="bg-[#1E1F22] border border-white/5 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#F2F3F5] border-b border-white/5 pb-4">Redes Sociais</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">
                  <MessageSquare className="w-4 h-4 text-[#5865F2]" /> Discord
                </label>
                <input type="text" placeholder="discord.gg/seuservidor" className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition" />
              </div>
              
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">
                  <Instagram className="w-4 h-4 text-[#E1306C]" /> Instagram
                </label>
                <input type="text" placeholder="@seuservidor" className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition" />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">
                  <Youtube className="w-4 h-4 text-[#FF0000]" /> YouTube
                </label>
                <input type="text" placeholder="youtube.com/c/seuservidor" className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition" />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">
                  <Facebook className="w-4 h-4 text-[#1877F2]" /> Facebook
                </label>
                <input type="text" placeholder="facebook.com/seuservidor" className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition" />
              </div>
              
              <div>
                <label className="flex items-center gap-2 text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>
                  TikTok
                </label>
                <input type="text" placeholder="@seuservidor" className="w-full bg-[#111214] border border-white/10 rounded-md px-4 py-2.5 text-[#F2F3F5] focus:border-[#5865F2] outline-none transition" />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="flex items-center gap-2 bg-[#23A559] hover:bg-[#1E8F4C] text-white px-6 py-2.5 rounded-md font-medium transition-colors">
              <Save className="w-4 h-4" />
              Salvar Alterações
            </button>
          </div>
        </div>

        {/* Side Settings */}
        <div className="space-y-6">
          {/* Imagens */}
          <div className="bg-[#1E1F22] border border-white/5 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#F2F3F5] border-b border-white/5 pb-4">Imagens</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">Avatar do Servidor</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#2B2D31] rounded-full flex items-center justify-center border border-dashed border-[#B5BAC1]/30">
                    <ImageIcon className="w-6 h-6 text-[#B5BAC1]" />
                  </div>
                  <button className="bg-[#313338] hover:bg-[#404249] text-[#F2F3F5] px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    Alterar
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#B5BAC1] uppercase tracking-wider mb-2">Banner (Vitrine)</label>
                <div className="h-24 bg-[#2B2D31] rounded-lg flex items-center justify-center border border-dashed border-[#B5BAC1]/30 cursor-pointer hover:bg-[#313338] transition-colors">
                  <div className="text-center">
                    <ImageIcon className="w-6 h-6 text-[#B5BAC1] mx-auto mb-2" />
                    <span className="text-xs text-[#B5BAC1] font-medium">Clique para enviar imagem</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visibilidade */}
          <div className="bg-[#1E1F22] border border-white/5 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#F2F3F5] border-b border-white/5 pb-4">Visibilidade</h2>
            
            <div className="space-y-3">
              <label className={clsx(
                "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                isPublic ? "bg-[#23A559]/10 border-[#23A559]/30" : "bg-[#111214] border-white/5"
              )}>
                <input type="radio" name="visibility" className="hidden" checked={isPublic} onChange={() => setIsPublic(true)} />
                <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isPublic ? "bg-[#23A559]/20 text-[#23A559]" : "bg-[#2B2D31] text-[#B5BAC1]")}>
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-[#F2F3F5]">Público</div>
                  <div className="text-xs text-[#B5BAC1]">Aparece na lista de servidores da plataforma.</div>
                </div>
              </label>

              <label className={clsx(
                "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                !isPublic ? "bg-[#DA373C]/10 border-[#DA373C]/30" : "bg-[#111214] border-white/5"
              )}>
                <input type="radio" name="visibility" className="hidden" checked={!isPublic} onChange={() => setIsPublic(false)} />
                <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center shrink-0", !isPublic ? "bg-[#DA373C]/20 text-[#DA373C]" : "bg-[#2B2D31] text-[#B5BAC1]")}>
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-[#F2F3F5]">Privado</div>
                  <div className="text-xs text-[#B5BAC1]">Acessível apenas via IP direto.</div>
                </div>
              </label>
            </div>
          </div>

          {/* Automações */}
          <div className="bg-[#1E1F22] border border-white/5 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-bold text-[#F2F3F5] border-b border-white/5 pb-4">Automações</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#2B2D31] flex items-center justify-center">
                    <Clock className="w-4 h-4 text-[#B5BAC1]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#F2F3F5] text-sm">Auto Start</div>
                    <div className="text-xs text-[#B5BAC1]">Iniciar junto com o nó.</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={autoStart} onChange={() => setAutoStart(!autoStart)} />
                  <div className="w-9 h-5 bg-[#313338] rounded-full peer peer-checked:bg-[#23A559] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#2B2D31] flex items-center justify-center">
                    <HardDrive className="w-4 h-4 text-[#B5BAC1]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#F2F3F5] text-sm">Auto Backup</div>
                    <div className="text-xs text-[#B5BAC1]">Backup diário automático.</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={autoBackup} onChange={() => setAutoBackup(!autoBackup)} />
                  <div className="w-9 h-5 bg-[#313338] rounded-full peer peer-checked:bg-[#23A559] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
