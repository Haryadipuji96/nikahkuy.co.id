'use client';

import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';

export default function CoverPage() {
  const router = useRouter();
  const params = useParams();
  const { slug, nama } = params as { slug: string; nama: string };

  const handleOpenInvitation = () => {
    router.push(`/undangan/${slug}/${nama}`);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden px-4 sm:px-6">
      {/* Container untuk gambar dengan aspect ratio yang jelas */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/pernikahan.jpg"
          alt="Pernikahan"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: 'center center'
          }}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10"></div>

      {/* Konten */}
      <div className="relative z-20 text-center text-white max-w-md sm:max-w-xl px-4 py-8">
        <h2 className="italic text-2xl sm:text-3xl mb-2">The Wedding of</h2>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-[cursive] font-bold mb-2 sm:mb-4 tracking-wide">
          {nama.replace('-', ' & ')}
        </h1>
        <p className="text-base sm:text-lg mb-1">Sabtu</p>
        <p className="text-sm sm:text-base mb-4">05 / Oktober / 2019</p>
        <p className="text-xs sm:text-sm tracking-wide mb-6">
          WE INVITE YOU TO CELEBRATE OUR WEDDING
        </p>

        <button
          onClick={handleOpenInvitation}
          className="mt-2 px-6 sm:px-8 py-2 sm:py-3 bg-white text-gray-800 font-medium sm:font-semibold rounded-full hover:bg-rose-500 hover:text-white transition duration-300 text-sm sm:text-base"
        >
          Buka Undangan
        </button>
      </div>
    </div>
  );
}