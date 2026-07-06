import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface InnerPageHeaderProps {
  title?: string;
  backUrl?: string;
}

export function InnerPageHeader({ title, backUrl = "/meus-servidores" }: InnerPageHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="mb-6 bg-transparent">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(backUrl)}
          className="flex items-center gap-2 px-3 py-2 text-[#B5BAC1] bg-transparent hover:bg-[#2B2D31] hover:text-[#F2F3F5] rounded-md transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>
        {title && (
          <h1 className="text-xl font-bold text-[#F2F3F5]">{title}</h1>
        )}
      </div>
    </div>
  );
}
