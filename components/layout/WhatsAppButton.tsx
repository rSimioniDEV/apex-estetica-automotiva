export default function WhatsAppButton({ phone }: { phone: string }) {
  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(
        "Olá! Quero agendar um horário na APEX Estética Automotiva."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full bg-[#25D366] p-4 text-white shadow-lg shadow-black/40 transition-transform hover:scale-110"
      aria-label="Falar no WhatsApp"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.34.653 4.527 1.786 6.393L4 29l7.81-1.746A11.94 11.94 0 0 0 16.004 27C22.632 27 28 21.627 28 15S22.632 3 16.004 3Zm6.997 16.845c-.297.833-1.469 1.53-2.403 1.727-.638.132-1.472.238-4.276-.918-3.588-1.483-5.9-5.11-6.08-5.348-.174-.238-1.464-1.945-1.464-3.71 0-1.765.929-2.635 1.257-2.997.298-.328.65-.41.867-.41.217 0 .434.002.623.011.2.01.468-.076.732.558.297.716 1.007 2.481 1.096 2.66.09.18.15.39.03.628-.12.24-.18.39-.36.6-.18.21-.378.469-.54.63-.18.18-.367.375-.158.734.21.359.933 1.539 2.004 2.492 1.377 1.227 2.539 1.607 2.897 1.788.358.18.567.15.777-.09.21-.24.898-1.05 1.138-1.41.24-.36.478-.3.807-.18.328.12 2.09.986 2.448 1.166.358.18.597.27.687.42.09.15.09.868-.208 1.7Z" />
      </svg>
    </a>
  );
}
