import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFloating({ phone, message = "Hello! I need some help." }) {
  const cleaned = phone.replace(/\D/g, "");
  const encodedMsg = encodeURIComponent(message);
  const url = `https://wa.me/${cleaned}?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-6 right-6 group">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110 animate-pulse"
      >
        <FaWhatsapp size={28} />
      </a>

      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-black text-white text-sm px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
        Chat on WhatsApp
      </span>
    </div>
  );
}
