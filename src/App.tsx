/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

// --- Mock Data ---
const MOCK_MARKETS = [
  { symbol: 'AAPL', name: 'Apple Inc.', supplyApy: '4.2%', borrowApy: '5.8%', totalSupplied: '$14.2M', totalBorrowed: '$8.4M', ltv: '80%' },
  { symbol: 'NVDA', name: 'Nvidia Corp.', supplyApy: '6.1%', borrowApy: '8.2%', totalSupplied: '$22.1M', totalBorrowed: '$15.9M', ltv: '75%' },
  { symbol: 'TSLA', name: 'Tesla Inc.', supplyApy: '5.5%', borrowApy: '7.4%', totalSupplied: '$9.8M', totalBorrowed: '$6.1M', ltv: '70%' },
  { symbol: 'MSFT', name: 'Microsoft', supplyApy: '3.8%', borrowApy: '5.1%', totalSupplied: '$18.5M', totalBorrowed: '$10.2M', ltv: '85%' },
  { symbol: 'AMZN', name: 'Amazon.com', supplyApy: '4.0%', borrowApy: '5.4%', totalSupplied: '$12.4M', totalBorrowed: '$7.8M', ltv: '80%' },
];

// --- Components ---

const MajorGrid = () => (
  <div className="fixed inset-0 z-10 pointer-events-none grid grid-cols-4 grid-rows-3 opacity-20">
    {Array.from({ length: 12 }).map((_, i) => (
      <div key={i} className="border-r border-b border-white/20" />
    ))}
  </div>
);

const GlitchBackground = () => {
  // Using a placeholder statue image of a philosopher bust.
  const imageUrl = "https://images.unsplash.com/photo-1565118531796-763e5082d113?q=80&w=1920&auto=format&fit=crop";
  
  return (
    <div className="absolute right-0 top-0 w-full lg:w-[75vw] h-screen pointer-events-none overflow-hidden z-0">
      {/* Base Image with Purple/Blue Duotone Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 mix-blend-screen"
        style={{ 
          backgroundImage: `url(${imageUrl})`, 
          backgroundPosition: 'center 20%',
          filter: 'grayscale(100%) sepia(100%) hue-rotate(230deg) saturate(400%) contrast(1.5) brightness(0.7)'
        }}
      />
      
      {/* Glitch Layers */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 glitch-layer-1 mix-blend-screen"
        style={{ 
          backgroundImage: `url(${imageUrl})`, 
          backgroundPosition: 'center 20%',
          filter: 'grayscale(100%) sepia(100%) hue-rotate(230deg) saturate(400%) contrast(1.5) brightness(0.9)'
        }}
      />
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 glitch-layer-2 mix-blend-screen"
        style={{ 
          backgroundImage: `url(${imageUrl})`, 
          backgroundPosition: 'center 20%',
          filter: 'grayscale(100%) sepia(100%) hue-rotate(230deg) saturate(400%) contrast(1.5) brightness(0.9)'
        }}
      />

      {/* Halftone/Pixelated Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,#050505_20%,#050505_80%,transparent_80%,transparent)] bg-[length:4px_4px] opacity-60 mix-blend-overlay" />

      {/* Scanlines and Scratches */}
      <div className="absolute inset-0 scanlines opacity-50 mix-blend-overlay" />
      <div className="absolute inset-0 scratch-overlay" />
      
      {/* Gradients to blend the image into the dark background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent w-full lg:w-3/4" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] h-full opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-transparent h-32 opacity-90" />
    </div>
  );
};

const Navbar = ({ currentView, setCurrentView }: { currentView: string, setCurrentView: (v: string) => void }) => (
  <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-6 border-b border-white/10 bg-[#050505]/80 backdrop-blur-sm">
    <div className="flex items-center gap-16">
      <div 
        className="text-2xl font-sans font-bold tracking-tighter cursor-pointer"
        onClick={() => setCurrentView('home')}
      >
        Nexus
      </div>
      <nav className="hidden md:flex items-center gap-8 text-xs text-[#888888] tracking-widest uppercase">
        <button 
          onClick={() => setCurrentView('markets')}
          className={`transition-colors hover:text-white ${currentView === 'markets' ? 'text-white' : ''}`}
        >
          Markets
        </button>
        <button className="hover:text-white transition-colors">Signals</button>
        <button className="hover:text-white transition-colors">Chain Data</button>
        <button className="hover:text-white transition-colors">Terminal</button>
        <button className="hover:text-white transition-colors">Docs</button>
        <button className="hover:text-white transition-colors">Protocol</button>
      </nav>
    </div>
    <button className="px-6 py-2 text-xs uppercase tracking-widest border border-white/20 hover:bg-white/5 transition-colors">
      Connect wallet
    </button>
  </header>
);

const StatusBar = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(`UTC ${now.toISOString().split('T')[1].split('.')[0]}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-3 border-t border-white/10 bg-[#050505]/90 text-[10px] text-[#888888] tracking-widest uppercase">
      <div>ALL SYSTEMS NOMINAL</div>
      <div>FEED LATENCY 12ms</div>
      <div className="flex gap-8">
        <span>NEXUS PROTOCOL v2.4.1</span>
        <span>{time}</span>
      </div>
    </footer>
  );
};

const Sparkline = ({ data, color, className = '' }: { data: number[], color: string, className?: string }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 100;
  const height = 40;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`w-full h-full overflow-visible ${className}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#grad-${color})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

const VolumeBars = ({ value }: { value: number }) => {
  // Simulate volume bars like ||||||||||
  const maxBars = 40;
  const activeBars = Math.floor((value / 100) * maxBars);
  
  return (
    <div className="flex gap-[2px] h-3 items-end opacity-60">
      {Array.from({ length: maxBars }).map((_, i) => (
        <div 
          key={i} 
          className={`w-[2px] bg-white ${i < activeBars ? 'h-full' : 'h-[30%] opacity-30'}`}
        />
      ))}
    </div>
  );
};

const MarketsView = () => (
  <div className="w-full h-full flex flex-col pt-8 relative z-20 max-w-6xl mx-auto animate-in fade-in duration-500">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="text-3xl font-sans font-medium tracking-tight mb-2">Tokenized Markets</h2>
        <div className="text-[10px] text-[#888888] tracking-widest uppercase">// LENDING & BORROWING PROTOCOL</div>
      </div>
      <div className="flex gap-4">
        <div className="bg-[#0a0a0a]/80 border border-white/10 p-3 px-6">
          <div className="text-[10px] text-[#888888] mb-1">TOTAL MARKET SIZE</div>
          <div className="text-lg text-[#00ff66] font-mono">$77.0M</div>
        </div>
        <div className="bg-[#0a0a0a]/80 border border-white/10 p-3 px-6">
          <div className="text-[10px] text-[#888888] mb-1">TOTAL BORROWED</div>
          <div className="text-lg text-[#ff4e00] font-mono">$48.4M</div>
        </div>
      </div>
    </div>

    <div className="w-full bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 relative">
      <div className="bracket-tl" />
      <div className="bracket-tr" />
      <div className="bracket-bl" />
      <div className="bracket-br" />

      {/* Table Header */}
      <div className="grid grid-cols-6 gap-4 p-4 border-b border-white/10 text-[10px] text-[#888888] tracking-widest uppercase">
        <div className="col-span-2">Asset</div>
        <div className="text-right">Total Supplied</div>
        <div className="text-right">Supply APY</div>
        <div className="text-right">Total Borrowed</div>
        <div className="text-right">Borrow APY</div>
      </div>

      {/* Table Body */}
      <div className="flex flex-col">
        {MOCK_MARKETS.map((market, i) => (
          <div key={market.symbol} className="grid grid-cols-6 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group items-center">
            <div className="col-span-2 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold group-hover:bg-white group-hover:text-black transition-colors">
                {market.symbol[0]}
              </div>
              <div>
                <div className="text-sm text-white group-hover:text-[#00ff66] transition-colors">{market.symbol}</div>
                <div className="text-[10px] text-[#888888]">{market.name}</div>
              </div>
            </div>
            <div className="text-right font-mono text-sm">{market.totalSupplied}</div>
            <div className="text-right font-mono text-sm text-[#00ff66]">{market.supplyApy}</div>
            <div className="text-right font-mono text-sm">{market.totalBorrowed}</div>
            <div className="text-right font-mono text-sm text-[#ff4e00]">{market.borrowApy}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="min-h-screen bg-[#050505] text-white font-mono overflow-hidden relative selection:bg-white/20">
      <div className="noise-overlay" />
      <div className="absolute inset-0 bg-grid-minor opacity-30 pointer-events-none" />
      <MajorGrid />
      
      <GlitchBackground />

      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      <main className="relative z-10 flex h-screen pt-24 pb-12 px-8 md:px-16">
        {currentView === 'home' ? (
          <>
            {/* Left Column: Hero Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center pr-8 relative z-20">
              {/* Decorative stripes behind text */}
              <div className="absolute -left-16 top-1/4 w-32 h-64 bg-stripes opacity-20 -z-10" />
              
              <div className="text-[10px] text-[#888888] tracking-widest uppercase mb-6 flex items-center gap-2">
                <span>// NEXUS_FEED ACTIVE</span>
                <span>—</span>
                <span>AAPL DOM: 12.4%</span>
                <span>—</span>
                <span>MARKET: <span className="text-[#00ff66]">OPEN</span></span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-[84px] leading-[0.9] font-sans font-medium tracking-tight mb-8">
                Tokenized<br />
                <span className="font-mono font-light text-white/90"> [Equities]</span>
              </h1>
              
              <p className="text-[#888888] text-sm md:text-base max-w-md leading-relaxed mb-12">
                Real-time intelligence, on chain signals, and predictive analytics. Engineered for those who demand liquidity before the market.
              </p>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setCurrentView('markets')}
                  className="px-8 py-3 text-xs uppercase tracking-widest border border-white/20 hover:bg-white/5 transition-colors"
                >
                  View Markets
                </button>
                <button className="px-8 py-3 text-xs uppercase tracking-widest bg-white/10 border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2 group">
                  Launch Terminal
                  <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  <ChevronRight className="w-4 h-4 -ml-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            </div>

            {/* Right Column: Widgets */}
            <div className="hidden lg:block w-1/2 relative">
              
              {/* Top Right Widget: Chart */}
              <div className="absolute top-[20%] right-[5%] w-[320px] bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 p-4">
                <div className="bracket-tl" />
                <div className="bracket-tr" />
                <div className="bracket-bl" />
                <div className="bracket-br" />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] text-[#888888] tracking-widest">//AAPL_USD</div>
                  <ArrowUpRight className="w-3 h-3 text-[#888888]" />
                </div>
                
                <div className="h-[100px] relative mb-4">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[8px] text-[#555]">
                    <span>190</span>
                    <span>180</span>
                    <span>170</span>
                    <span>160</span>
                  </div>
                  <div className="ml-6 h-full">
                    <Sparkline data={[165, 170, 168, 175, 172, 180, 178, 185, 182, 188]} color="#ff4e00" />
                  </div>
                </div>
                
                <div className="text-[10px] text-[#888888]">
                  Asset: Apple Inc - AAPL<br />
                  Network: Nexus Layer 2
                </div>
              </div>

              {/* Bottom Center Widget: Chart */}
              <div className="absolute bottom-[15%] left-[10%] w-[300px] bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 p-4">
                <div className="bracket-tl" />
                <div className="bracket-tr" />
                <div className="bracket-bl" />
                <div className="bracket-br" />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] text-[#888888] tracking-widest">//TSLA_USD</div>
                  <ArrowUpRight className="w-3 h-3 text-[#888888]" />
                </div>
                
                <div className="h-[80px] relative mb-4">
                   <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[8px] text-[#555]">
                    <span>220</span>
                    <span>200</span>
                    <span>180</span>
                    <span>160</span>
                  </div>
                  <div className="ml-6 h-full">
                    <Sparkline data={[160, 165, 162, 170, 180, 175, 190, 185, 200, 210]} color="#00ff66" />
                  </div>
                </div>
                
                <div className="text-[10px] text-[#888888]">
                  Asset: Tesla - TSLA<br />
                  Layer: EVM Execution Chain
                </div>
              </div>

              {/* Bottom Right Widget: Data List */}
              <div className="absolute bottom-[5%] right-[0%] w-[380px] bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 p-5">
                <div className="bracket-tl" />
                <div className="bracket-tr" />
                <div className="bracket-bl" />
                <div className="bracket-br" />
                
                <div className="flex flex-col gap-3 text-xs">
                  {/* Row 1 */}
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="w-10 text-[#888888] group-hover:text-white transition-colors">AAPL</div>
                    <div className="flex-1 px-4"><VolumeBars value={85} /></div>
                    <div className="w-20 text-right">$188.24</div>
                    <div className="w-16 text-right text-[#00ff66]">▲ 2.14%</div>
                  </div>
                  {/* Row 2 */}
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="w-10 text-[#888888] group-hover:text-white transition-colors">TSLA</div>
                    <div className="flex-1 px-4"><VolumeBars value={95} /></div>
                    <div className="w-20 text-right">$210.12</div>
                    <div className="w-16 text-right text-[#00ff66]">▲ 4.73%</div>
                  </div>
                  {/* Row 3 */}
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="w-10 text-[#888888] group-hover:text-white transition-colors">MSFT</div>
                    <div className="flex-1 px-4"><VolumeBars value={60} /></div>
                    <div className="w-20 text-right">$412.80</div>
                    <div className="w-16 text-right text-[#ff3333]">▼ 0.88%</div>
                  </div>
                  
                  <div className="h-[1px] bg-white/10 my-2 w-full" />
                  
                  {/* Footer Stats */}
                  <div className="flex items-center justify-between text-[#888888]">
                    <div>TVL</div>
                    <div className="text-white">$3.61B</div>
                    <div className="text-[#00ff66]">▲ 1.90%</div>
                  </div>
                  <div className="flex items-center justify-between text-[#888888]">
                    <div>VOL 24H</div>
                    <div className="text-white">$842M</div>
                    <div className="text-[#ff3333]">▼ 0.30%</div>
                  </div>
                </div>
              </div>

            </div>
          </>
        ) : (
          <MarketsView />
        )}
      </main>

      <StatusBar />
    </div>
  );
}

