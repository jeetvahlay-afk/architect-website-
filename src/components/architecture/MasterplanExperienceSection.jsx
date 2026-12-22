import { useState } from 'react';
import { Eye, Layers } from 'lucide-react';
import { GENERATED_MEDIA } from '../../data/siteConfig.js';
import { MASTERPLAN_BUILDINGS } from '../../three/buildMasterplanModel.js';
import { DraftRule, EditorialReveal, RevealLine } from '../MotionPrimitives.jsx';
import { MasterplanScene3D } from './MasterplanScene3D.jsx';

export function MasterplanExperienceSection() {
  const [cameraMode, setCameraMode] = useState('perspective');
  const [selectedBuildingId, setSelectedBuildingId] = useState(MASTERPLAN_BUILDINGS[0].id);
  const [layersVisible, setLayersVisible] = useState({
    boundary: true,
    buildings: true,
    circulation: true,
    landscape: true,
  });

  const selectedBuilding =
    MASTERPLAN_BUILDINGS.find((b) => b.id === selectedBuildingId) ?? MASTERPLAN_BUILDINGS[0];

  const toggleLayer = (key) => {
    setLayersVisible((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="masterplan-studio"
      aria-label="Interactive Masterplanning Experience"
      className="scroll-mt-[68px] bg-[#FAF8F4] text-[#231F1B] py-24 sm:py-32 border-b border-[#231F1B]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <EditorialReveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#8C6B4A]">
                03 · Interactive Masterplanning Study
              </p>
            </EditorialReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.02] text-[#231F1B]">
              <RevealLine>Site organization, circulation</RevealLine>
              <RevealLine delay={0.07} className="italic text-[#6E563E]">
                and open-space balance.
              </RevealLine>
            </h2>
          </div>

          <EditorialReveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm text-[#524B43] max-w-md lg:ml-auto leading-relaxed">
              Orbit the illustrative 3D site study, switch between perspective and plan views, toggle spatial layers, and inspect building placement relationships.
            </p>
          </EditorialReveal>
        </div>

        <DraftRule tone="light" />

        {/* Interactive 3D Site Model + Spatial Inspector */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#231F1B]/14 bg-[#EFEBE3] p-3">
              <div className="flex items-center gap-1.5" role="group" aria-label="Masterplan camera angle">
                <button
                  type="button"
                  aria-pressed={cameraMode === 'perspective'}
                  onClick={() => setCameraMode('perspective')}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    cameraMode === 'perspective'
                      ? 'bg-[#231F1B] text-[#FAF8F4]'
                      : 'bg-[#FAF8F4] text-[#231F1B] hover:bg-[#FFFFFF]'
                  }`}
                >
                  Perspective
                </button>
                <button
                  type="button"
                  aria-pressed={cameraMode === 'top'}
                  onClick={() => setCameraMode('top')}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    cameraMode === 'top'
                      ? 'bg-[#231F1B] text-[#FAF8F4]'
                      : 'bg-[#FAF8F4] text-[#231F1B] hover:bg-[#FFFFFF]'
                  }`}
                >
                  Top Plan View
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Toggle site layers">
                {[
                  { key: 'boundary', label: 'Site Boundary' },
                  { key: 'buildings', label: 'Massing' },
                  { key: 'circulation', label: 'Routes' },
                  { key: 'landscape', label: 'Landscape & Water' },
                ].map((layer) => {
                  const active = layersVisible[layer.key];
                  return (
                    <button
                      key={layer.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleLayer(layer.key)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8C6B4A] text-[#FAF8F4] border-[#8C6B4A]'
                          : 'bg-[#FAF8F4] text-[#524B43] border-[#231F1B]/16'
                      }`}
                    >
                      <Layers className="w-3 h-3" aria-hidden="true" />
                      {layer.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <MasterplanScene3D
              cameraMode={cameraMode}
              layersVisible={layersVisible}
              selectedBuildingId={selectedBuildingId}
            />
          </div>

          {/* Right Spatial Relationship Inspector & Aerial Reference (Side-by-side on Tablet) */}
          <div className="xl:col-span-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6 items-start">
            <div className="border border-[#231F1B]/14 bg-[#EFEBE3] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#231F1B]/12 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C6B4A]">
                  Building Massing Selector
                </span>
                <Eye className="w-4 h-4 text-[#6E655B]" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-1.5" role="group" aria-label="Select masterplan building volume">
                {MASTERPLAN_BUILDINGS.map((b) => {
                  const active = b.id === selectedBuilding.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedBuildingId(b.id)}
                      className={`text-left px-3.5 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#231F1B] text-[#FAF8F4] border-[#231F1B]'
                          : 'bg-[#FAF8F4] text-[#231F1B] border-[#231F1B]/14 hover:border-[#8C6B4A]'
                      }`}
                    >
                      {b.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#231F1B]/12 text-xs">
                <p className="font-mono uppercase tracking-[0.12em] text-[#8C6B4A]">
                  {selectedBuilding.role}
                </p>
                <p className="text-[#231F1B] font-medium leading-relaxed">
                  {selectedBuilding.orientation}
                </p>
                <p className="text-[#524B43] leading-relaxed">
                  {selectedBuilding.relationship}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="border border-[#231F1B]/14 overflow-hidden">
                <img
                  src={GENERATED_MEDIA.architectureMasterplan}
                  alt="Aerial architectural masterplanning visualization showing linear green park spine, courtyard blocks, and water basin"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover natural-plate"
                />
              </div>
              <p className="font-mono text-[10.5px] text-[#6E655B] leading-snug">
                Illustrative urban masterplanning study — green pedestrian corridor connecting stepped perimeter blocks and retention basin. No site-specific dimensions implied.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
