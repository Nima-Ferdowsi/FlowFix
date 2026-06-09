import { useState } from 'react';
import CRMSidebar from '../../components/layout/CRMSidebar';
import { kpiCards, technicians, ganttTimeHeaders, aiEscalations, serviceVelocityBars, fleetLegend, dayLabels } from '../../data/crm';

export default function CRMAdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-[#0f172a] text-[#f1f5f9] overflow-hidden h-screen flex">
      <div className="flex h-screen w-full">
        <CRMSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 flex flex-col h-screen overflow-hidden">
          <header className="h-16 px-4 md:px-8 flex items-center justify-between bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] border-b border-[#334155] sticky top-0 z-30">
            <button className="md:hidden mr-3 text-[#94a3b8]" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="flex items-center flex-1 max-w-xl relative">
              <span className="material-symbols-outlined absolute left-3 text-[#94a3b8] text-lg">search</span>
              <input
                className="w-full bg-[#020617] border-[#334155] border rounded-full pl-10 pr-4 py-2 text-[14px] focus:ring-2 focus:ring-[#3b82f6] focus:outline-none transition-all text-[#f1f5f9] placeholder:text-[#64748b]"
                placeholder="Search by customer, address, or technician ID..."
                type="text"
              />
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#94a3b8] hover:bg-[#1e293b] transition-colors relative" aria-label="Notifications">
                  <span className="material-symbols-outlined">notifications</span>
                  <span className="absolute top-2 right-2 w-2 h-2 bg-[#f97316] rounded-full border-2 border-[#020617]" />
                </button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#94a3b8] hover:bg-[#1e293b] transition-colors" aria-label="Settings">
                  <span className="material-symbols-outlined">settings</span>
                </button>
              </div>
              <div className="h-8 w-px bg-[#334155]" />
              <button className="bg-[#ea580c] text-white font-[14px] px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg shadow-[#ea580c]/20 hover:scale-[1.02] active:scale-95 transition-all leading-[20px]">
                <span className="material-symbols-outlined text-sm">warning</span>
                <span className="text-[14px] font-semibold tracking-[0.05em]">EMERGENCY DISPATCH</span>
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-8 bg-[#0f172a]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {kpiCards.map((card) => (
                <div key={card.label} className="bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] p-6 rounded-xl flex flex-col justify-between border border-white/5">
                  <div className="flex justify-between items-start">
                    <div className="bg-[#3b82f6]/10 p-2 rounded-lg">
                      <span className="material-symbols-outlined text-[#3b82f6]">{card.icon}</span>
                    </div>
                    <span className={`text-xs font-bold ${card.accentClass}`}>{card.accent}</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-[#94a3b8] text-[14px] leading-[20px] tracking-[0.05em] font-semibold">{card.label}</p>
                    <h3 className="font-['Lexend'] text-[24px] leading-[32px] font-bold text-[#f1f5f9]">{card.value}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2 bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] rounded-xl overflow-hidden flex flex-col h-[500px] border border-white/5">
                <div className="px-6 py-4 border-b border-[#334155] flex justify-between items-center">
                  <h2 className="font-['Lexend'] text-[20px] leading-[28px] font-bold">Technician Dispatcher</h2>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-[#1e293b] rounded-md text-xs font-bold">Day</button>
                    <button className="px-3 py-1 text-[#94a3b8] text-xs">Week</button>
                  </div>
                </div>
                <div className="flex-1 overflow-x-auto custom-scrollbar flex">
                  <div className="w-48 shrink-0 border-r border-[#334155] bg-[#0f172a]">
                    <div className="h-10 border-b border-[#334155]" />
                    <div className="flex flex-col">
                      {technicians.map((tech) => (
                        <div key={tech.name} className="h-16 px-4 flex items-center border-b border-white/5">
                          <div className="flex items-center space-x-2">
                            <div className={`w-8 h-8 rounded-full ${tech.bg} flex items-center justify-center text-[10px] font-bold`}>
                              {tech.initials}
                            </div>
                            <span className="text-xs font-semibold">{tech.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 min-w-[800px] gantt-grid relative">
                    <div className="h-10 border-b border-[#334155] flex">
                      {ganttTimeHeaders.map((t) => (
                        <div key={t} className="w-[100px] text-[10px] text-[#94a3b8] p-2 border-r border-white/5">
                          {t}
                        </div>
                      ))}
                    </div>
                    <div className="relative w-full h-full p-2">
                      <div className="absolute top-[8px] left-[20px] w-[250px] h-12 bg-[#3b82f6]/20 border-l-4 border-[#3b82f6] rounded-r flex flex-col justify-center px-3 hover:bg-[#3b82f6]/30 transition-colors">
                        <p className="text-[10px] font-bold text-[#3b82f6] leading-tight">Pipe Repair #8821</p>
                        <p className="text-[9px] text-[#94a3b8]">442 Oak Ln.</p>
                      </div>
                      <div className="absolute top-[8px] left-[320px] w-[180px] h-12 bg-[#1e293b] border-l-4 border-[#94a3b8]/50 rounded-r flex flex-col justify-center px-3 opacity-60">
                        <p className="text-[10px] font-bold text-[#f1f5f9] leading-tight">Maintenance Check</p>
                        <p className="text-[9px] text-[#94a3b8]">120 River Dr.</p>
                      </div>
                      <div className="absolute top-[72px] left-[150px] w-[300px] h-12 bg-[#f97316]/20 border-l-4 border-[#f97316] rounded-r flex flex-col justify-center px-3 hover:bg-[#f97316]/30 transition-colors animate-pulse">
                        <p className="text-[10px] font-bold text-[#f97316] leading-tight">EMERGENCY BURST PIPE</p>
                        <p className="text-[9px] text-[#94a3b8]">909 Sunset Blvd.</p>
                      </div>
                      <div className="absolute top-[136px] left-0 w-[400px] h-12 bg-emerald-500/20 border-l-4 border-emerald-500 rounded-r flex flex-col justify-center px-3">
                        <p className="text-[10px] font-bold text-emerald-400 leading-tight">Water Heater Installation</p>
                        <p className="text-[9px] text-[#94a3b8]">Multi-Point Apt Complex</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] rounded-xl overflow-hidden flex flex-col h-[500px] border border-white/5">
                <div className="px-6 py-4 border-b border-[#334155]">
                  <h2 className="font-['Lexend'] text-[20px] leading-[28px] font-bold">Fleet Activity</h2>
                </div>
                <div className="flex-1 relative bg-slate-800">
                  <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
                    <div className="w-full h-full bg-slate-700 flex items-center justify-center text-[#94a3b8] text-sm">
                      Map View
                    </div>
                  </div>
                  <div className="absolute top-1/4 left-1/3 group cursor-pointer">
                    <div className="w-8 h-8 bg-[#3b82f6] rounded-full flex items-center justify-center border-4 border-[#0f172a] shadow-xl hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-white text-sm">local_shipping</span>
                    </div>
                    <div className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-2 w-32 bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] p-2 rounded text-[10px] z-10 border border-white/5">
                      <b>Unit 404</b><br />
                      Speed: 45mph<br />
                      Status: Dispatched
                    </div>
                  </div>
                  <div className="absolute bottom-1/3 right-1/4 group cursor-pointer">
                    <div className="w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center border-4 border-[#0f172a] shadow-xl hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-white text-sm">warning</span>
                    </div>
                    <div className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-2 w-32 bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] p-2 rounded text-[10px] z-10 border border-white/5">
                      <b>Unit 201 (Urgent)</b><br />
                      Speed: 55mph<br />
                      Status: On Site
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t border-[#334155] flex justify-center space-x-4">
                  {fleetLegend.map((dot) => (
                    <div key={dot.label} className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${dot.color}`} />
                      <span className="text-[10px] text-[#94a3b8]">{dot.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] rounded-xl flex flex-col h-[400px] border border-white/5">
                <div className="px-6 py-4 border-b border-[#334155] flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className="material-symbols-outlined text-[#f97316]">smart_toy</span>
                    <h2 className="font-['Lexend'] text-[20px] leading-[28px] font-bold">AI Escalations</h2>
                  </div>
                  <span className="bg-[#ffdad6]/10 text-[#ffdad6] px-2 py-1 rounded text-[10px] font-bold">3 CRITICAL</span>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {aiEscalations.map((item) => (
                    <div key={item.id} className="p-4 border-b border-white/5 hover:bg-[#1e293b]/50 transition-colors cursor-pointer group">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs font-bold text-[#f1f5f9]">{item.name}</span>
                        <span className="text-[10px] text-[#94a3b8]">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-[#94a3b8] mb-2 line-clamp-1 italic">{item.msg}</p>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded-full ${item.tagClass} text-[9px] font-bold`}>{item.tag}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#1e293b] text-[#94a3b8] text-[9px] font-bold">{item.id}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="p-3 text-center text-[#3b82f6] text-[14px] font-bold hover:bg-[#3b82f6]/5 transition-colors border-t border-[#334155] leading-[20px] tracking-[0.05em]">
                  View All Inbox
                </button>
              </div>

              <div className="bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] rounded-xl flex flex-col h-[400px] border border-white/5">
                <div className="px-6 py-4 border-b border-[#334155]">
                  <h2 className="font-['Lexend'] text-[20px] leading-[28px] font-bold">Service Velocity</h2>
                </div>
                <div className="flex-1 p-6 flex flex-col justify-end">
                  <div className="relative h-48 w-full flex items-end space-x-4 px-4">
                    {serviceVelocityBars.map((bar, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-lg group relative"
                        style={{
                          height: bar.h,
                          backgroundColor: bar.active ? '#3b82f6' : '#334155',
                          boxShadow: bar.active ? '0 0 20px rgba(59,130,246,0.3)' : 'none',
                        }}
                      >
                        <div className={`absolute -top-8 left-1/2 -translate-x-1/2 ${bar.active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity text-[10px] bg-[#3b82f6] text-white px-2 py-1 rounded`}>
                          {bar.value}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between px-4 mt-4 text-[10px] text-[#94a3b8] font-bold">
                    {dayLabels.map((d) => <span key={d}>{d}</span>)}
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-3 bg-[#1e293b] rounded-lg">
                      <p className="text-[10px] text-[#94a3b8]">Total Calls</p>
                      <p className="text-[20px] leading-[28px] font-bold text-[#f1f5f9]">1,204</p>
                    </div>
                    <div className="p-3 bg-[#1e293b] rounded-lg">
                      <p className="text-[10px] text-[#94a3b8]">Resolution Rate</p>
                      <p className="text-[20px] leading-[28px] font-bold text-emerald-400">94.2%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div className="hidden md:flex fixed bottom-6 left-1/2 -translate-x-1/2 bg-[rgba(30,41,59,0.7)] backdrop-blur-[12px] px-6 py-3 rounded-full items-center space-x-8 shadow-2xl border border-[#3b82f6]/20 z-[60]">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-[#f1f5f9] tracking-wide">SYSTEM: OPTIMAL</span>
        </div>
        <div className="h-4 w-px bg-[#334155]" />
        <div className="flex items-center space-x-4">
          <div className="flex -space-x-2">
            {[1, 2].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full border-2 border-[#1e293b] bg-[#1e293b]" />
            ))}
            <div className="w-6 h-6 rounded-full border-2 border-[#1e293b] bg-[#1e293b] flex items-center justify-center text-[8px] font-bold text-[#94a3b8]">
              +12
            </div>
          </div>
          <span className="text-xs text-[#94a3b8]">Technicians Online</span>
        </div>
        <div className="h-4 w-px bg-[#334155]" />
        <button className="text-[#3b82f6] text-xs font-bold hover:underline">Download Report</button>
      </div>
    </div>
  );
}
