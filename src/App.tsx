import { useEffect, useMemo, useState } from 'react';
import { CLIENT_CAMPAIGN_TRACKS } from './data/clientCampaigns';
import { evaluateGrowthForecast } from './engine/growthEngine';
import type { CampaignTrackId, GrowthLevers } from './engine/types';
import { LaunchPadHeader } from './components/LaunchPadHeader';
import { GrowthKpiStrip } from './components/GrowthKpiStrip';
import { LeversControlPanel } from './components/LeversControlPanel';
import { RevenueTrajectorySvg } from './components/RevenueTrajectorySvg';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<CampaignTrackId>(
    CLIENT_CAMPAIGN_TRACKS[0].id
  );
  const [levers, setLevers] = useState<GrowthLevers>(
    CLIENT_CAMPAIGN_TRACKS[0].defaultLevers
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const track = useMemo(
    () =>
      CLIENT_CAMPAIGN_TRACKS.find((t) => t.id === selectedId) ??
      CLIENT_CAMPAIGN_TRACKS[0],
    [selectedId]
  );

  const handleSelectTrack = (id: CampaignTrackId) => {
    const next =
      CLIENT_CAMPAIGN_TRACKS.find((t) => t.id === id) ??
      CLIENT_CAMPAIGN_TRACKS[0];
    setSelectedId(next.id);
    setLevers({ ...next.defaultLevers });
  };

  const forecast = useMemo(
    () => evaluateGrowthForecast(track, levers),
    [track, levers]
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-[#EDEDED] flex flex-col transition-colors duration-150">
      <LaunchPadHeader
        tracks={CLIENT_CAMPAIGN_TRACKS}
        selectedId={track.id}
        onSelectTrack={handleSelectTrack}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
              {track.stackLabel} · AOV ${track.avgOrderValueUsd}
            </div>
            <h1 className="mt-0.5 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              {track.title}
            </h1>
          </div>
        </div>

        <GrowthKpiStrip forecast={forecast} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5">
            <LeversControlPanel levers={levers} onChange={setLevers} />
          </div>
          <div className="lg:col-span-7">
            <RevenueTrajectorySvg trajectory={forecast.trajectory} />
          </div>
        </div>
      </main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-4 text-center text-xs text-neutral-500 dark:text-[#666666]">
        Webskitters LaunchPad · Omnichannel Web, Mobile &amp; SEO Growth Simulator built for{' '}
        <a
          href="https://www.webskitters.com"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-900 dark:text-[#EDEDED] hover:underline"
        >
          Webskitters
        </a>
      </footer>
    </div>
  );
}

export default App;
