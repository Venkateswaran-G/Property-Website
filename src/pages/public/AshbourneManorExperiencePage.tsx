import { PageHead } from '@/components/common/PageHead';
import { ManorHud } from '@/components/manor/ManorHud';
import { ManorModals } from '@/components/manor/ManorModals';
import { useManorAmbience } from '@/hooks/useManorAmbience';
import { useManorStore } from '@/stores/useManorStore';
import { AshbourneManorScene } from '@/three/AshbourneManorScene';
import { MANOR_SPACES } from '@/data/ashbourneManorSpaces';
import { LuxuryImage } from '@/components/common/LuxuryImage';

export function AshbourneManorExperiencePage() {
  useManorAmbience();
  const webglError = useManorStore((s) => s.webglError);
  const setActiveModal = useManorStore((s) => s.setActiveModal);

  return (
    <>
      <PageHead
        title="Ashbourne Manor — Real-Time 3D Estate Exploration"
        description="Welcome to Ashbourne Manor. Step inside a seventeenth-century Cotswold limestone estate in real-time 3D."
        canonicalPath="/"
      />

      <main className="relative h-screen w-screen overflow-hidden bg-[#171916]">
        {webglError ? (
          <div className="h-full w-full overflow-y-auto bg-[#F7F5EF] px-6 py-24 text-[#171916]">
            <div className="mx-auto max-w-5xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#858B78]">
                Photographic Fallback Experience
              </p>
              <h1 className="mt-2 font-editorial text-4xl">Ashbourne Manor</h1>
              <p className="mt-2 text-sm text-[#343832]">
                3D hardware acceleration is unavailable on this device. Explore Ashbourne Manor’s
                architectural spaces below.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {MANOR_SPACES.map((space) => (
                  <div key={space.id} className="border border-[#E7E3DA] bg-[#FFFFFF]">
                    <LuxuryImage
                      src={space.photoUrl}
                      alt={space.name}
                      aspectClassName="aspect-[16/10]"
                    />
                    <div className="p-5">
                      <p className="text-[10px] tracking-[0.14em] uppercase text-[#858B78]">
                        {space.floorLabel}
                      </p>
                      <h2 className="mt-1 font-editorial text-2xl">{space.name}</h2>
                      <p className="mt-2 text-sm text-[#343832]">{space.shortDescription}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveModal('booking')}
                className="mt-8 bg-[#171916] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F7F5EF]"
              >
                Book Your Stay
              </button>
            </div>
          </div>
        ) : (
          <AshbourneManorScene />
        )}

        <ManorHud />
        <ManorModals />
      </main>
    </>
  );
}
