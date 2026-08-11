import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function WhatsappButton() {
  const supportNumber = '5511999998888';
  const message = encodeURIComponent('Olá! Gostaria de obter ajuda ou informações sobre a plataforma Nicare Saúde.');
  const whatsappUrl = `https://wa.me/${supportNumber}?text=${message}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="whatsapp-float flex-center"
      title="Suporte Nicare no WhatsApp"
      aria-label="Contatar suporte no WhatsApp"
    >
      <MessageSquare size={28} />
    </a>
  );
}
