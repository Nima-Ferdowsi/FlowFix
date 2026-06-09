import { useState } from 'react';
import EmergencyBar from '../../components/layout/EmergencyBar';
import DashSidebar from '../../components/layout/DashSidebar';
import Footer from '../../components/layout/Footer';
import { dashboardActionLinks, dashboardServiceHistory } from '../../data/dashboard';

export default function DashboardPage() {
  const [showEmergency, setShowEmergency] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {showEmergency && <EmergencyBar onClose={() => setShowEmergency(false)} />}

      <div className="flex min-h-screen">
        <DashSidebar active="overview" isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 min-w-0 bg-surface">
          <div className="md:hidden flex items-center justify-between p-4 bg-surface-container-lowest border-b border-outline-variant/30">
            <div className="font-headline-md-mobile text-headline-md-mobile font-bold text-primary">FlowFix</div>
            <button onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
              <span className="material-symbols-outlined p-2">menu</span>
            </button>
          </div>

          <div className="px-margin-mobile md:px-margin-desktop py-8 max-w-container-max mx-auto space-y-stack-lg">
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-gutter">
              <div className="space-y-1">
                <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                  Welcome back, Sarah
                </h1>
                <p className="text-body-lg text-on-surface-variant">Your systems are running optimally.</p>
                <div className="mt-4">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full font-label-md hover:bg-secondary-fixed transition-colors">
                    <span className="material-symbols-outlined text-sm">swap_horiz</span>
                    <span>Switch to Commercial View</span>
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="bg-primary text-on-primary px-6 py-4 rounded-lg font-label-md flex items-center space-x-2 shadow-sm scale-95 active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">add_circle</span>
                  <span>Request New Service</span>
                </button>
                <button className="bg-tertiary-container text-on-tertiary-container px-6 py-4 rounded-lg font-label-md flex items-center space-x-2 shadow-sm scale-95 active:scale-90 transition-transform border border-tertiary/20 animate-pulse">
                  <span className="material-symbols-outlined">emergency_home</span>
                  <span>Emergency Call</span>
                </button>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden flex flex-col md:flex-row">
                <div className="flex-1 p-8 space-y-stack-md">
                  <div className="inline-flex items-center px-3 py-1 bg-tertiary-container/10 text-tertiary rounded-full font-label-md mb-2">
                    <span className="material-symbols-outlined text-sm mr-2">domain</span>
                    Multi-Property Overview
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Portfolio Status</h2>
                  <div className="grid grid-cols-2 gap-gutter pt-4">
                    <div className="p-4 bg-surface-container rounded-xl">
                      <div className="text-display-lg-mobile font-bold text-primary">3</div>
                      <div className="font-label-md text-on-surface-variant uppercase">Active Jobs</div>
                    </div>
                    <div className="p-4 bg-surface-container rounded-xl">
                      <div className="text-display-lg-mobile font-bold text-primary">12</div>
                      <div className="font-label-md text-on-surface-variant uppercase">Total Locations</div>
                    </div>
                  </div>
                  <div className="pt-6">
                    <button className="flex items-center text-primary font-bold hover:underline">
                      Manage All Properties <span className="material-symbols-outlined ml-1">arrow_forward</span>
                    </button>
                  </div>
                </div>
                <div className="md:w-72 bg-surface-container-low border-l border-outline-variant/10 p-6 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">Uptime Score</span>
                      <span className="text-sm text-primary">98.5%</span>
                    </div>
                    <div className="w-full bg-outline-variant/20 h-2 rounded-full">
                      <div className="bg-primary h-full w-[98.5%] rounded-full" />
                    </div>
                    <p className="text-xs text-on-surface-variant italic">
                      Across all 12 monitored commercial locations in Austin Metro.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-primary text-on-primary rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-container/30 rounded-full blur-3xl" />
                <div className="relative z-10 space-y-stack-sm">
                  <div className="font-label-md opacity-80 uppercase tracking-widest">Membership Status</div>
                  <h3 className="font-headline-md text-headline-md">Corporate Enterprise</h3>
                  <p className="text-body-md opacity-90 font-medium">Priority 2-hour Response Team Active</p>
                </div>
                <div className="relative z-10 pt-8 space-y-4">
                  <div className="flex justify-between text-xs font-bold uppercase">
                    <span>Annual Savings</span>
                    <span>$12,450 YTD</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-tertiary-fixed-dim h-full w-[65%]" />
                  </div>
                  <button className="w-full py-3 bg-white text-primary font-bold rounded-lg hover:bg-secondary-fixed transition-colors">
                    Manage Account Terms
                  </button>
                </div>
              </div>

              <div className="lg:col-span-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {dashboardActionLinks.map((item) => (
                  <div
                    key={item.title}
                    className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 flex items-center space-x-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center ${item.text}`}>
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                      <div>
                        <div className="font-bold text-on-surface">{item.title}</div>
                        <div className="text-xs text-on-surface-variant">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-12 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
                <div className="px-8 py-6 border-b border-outline-variant/20 flex items-center justify-between">
                  <h3 className="font-title-lg text-title-lg text-on-surface">Recent Service History</h3>
                  <button className="text-primary font-label-md hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low">
                      <tr>
                        <th className="px-8 py-4 font-label-md text-on-surface-variant">Date</th>
                        <th className="px-8 py-4 font-label-md text-on-surface-variant">Service Type</th>
                        <th className="px-8 py-4 font-label-md text-on-surface-variant">Status</th>
                        <th className="px-8 py-4 font-label-md text-on-surface-variant text-right">Invoices</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/10">
                      {dashboardServiceHistory.map((row) => (
                        <tr key={row.date} className="hover:bg-surface-container transition-colors group">
                          <td className="px-8 py-6 font-body-md text-on-surface">{row.date}</td>
                          <td className="px-8 py-6">
                            <div className="font-body-md text-on-surface font-semibold">{row.service}</div>
                            <div className="text-xs text-on-surface-variant">{row.detail}</div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full text-xs font-bold uppercase">
                              Completed
                            </span>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors" aria-label="Download invoice">
                              <span className="material-symbols-outlined">picture_as_pdf</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
      <button className="md:hidden fixed bottom-6 right-6 w-16 h-16 bg-tertiary-container text-on-tertiary-container rounded-full shadow-2xl flex items-center justify-center border border-tertiary/30 z-50 active:scale-90 transition-transform animate-pulse" aria-label="Emergency">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '32px' }}>
          emergency_home
        </span>
      </button>
    </>
  );
}
