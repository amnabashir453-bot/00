// src/app/page.tsx
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-green-100">
      {/* Header with editable top space and padding */}
      <header className="flex items-center justify-between bg-white shadow px-4 py-1 mt-6">
        {/* Left side - Picture */}
        <div className="flex items-center">
          <Image
            src="/amna.jpg" // 👈 apni pic ka naam yahan likho
            alt="Amna Bashir"
            width={40}
            height={40}
            className="rounded-full shadow-md"
          />
        </div>

        {/* Center - Name */}
        <h1 className="text-lg font-bold text-gray-800 text-center flex-1">
          AMNA BASHIR
        </h1>

        {/* Right side empty (for balance) */}
        <div className="w-[40px]" />
      </header>

      {/* Page Content (Editable Section) */}
      <section className="p-6 text-center">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Artificial Intelligence
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Artificial Intelligence (AI) is the simulation of human intelligence
          in machines that can learn, reason, and make decisions.  
          <br />
          ✨ Aap yahan apna content change kar sakti ho – chahe AI, study,
          portfolio ya apna intro likhna ho.
        </p>
      </section>
    </main>
  );
}
