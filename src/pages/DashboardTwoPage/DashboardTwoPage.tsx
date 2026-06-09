import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmergencyBar from '../../components/layout/EmergencyBar';
import DashSidebar from '../../components/layout/DashSidebar';
import Footer from '../../components/layout/Footer';
import { countdownItems, dashboardTwoServiceHistory } from '../../data/dashboard-two';

export default function DashboardTwoPage() {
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
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/book"
                  className="bg-primary text-on-primary px-6 py-4 rounded-lg font-label-md flex items-center space-x-2 shadow-sm scale-95 active:scale-90 transition-transform"
                >
                  <span className="material-symbols-outlined">add_circle</span>
                  <span>Request New Service</span>
                </Link>
                <button className="bg-tertiary-container text-on-tertiary-container px-6 py-4 rounded-lg font-label-md flex items-center space-x-2 shadow-sm scale-95 active:scale-90 transition-transform border border-tertiary/20 animate-pulse">
                  <span className="material-symbols-outlined">emergency_home</span>
                  <span>Emergency Call</span>
                </button>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden flex flex-col md:flex-row">
                <div className="flex-1 p-8 space-y-stack-md">
                  <div className="inline-flex items-center px-3 py-1 bg-primary-container/10 text-primary rounded-full font-label-md mb-2">
                    <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
                    Upcoming Appointment
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Main Line Inspection</h2>
                  <div className="flex items-center space-x-6">
                    {countdownItems.map((item, i) => (
                      <div key={item.label} className="flex items-center">
                        <div className="text-center">
                          <div className="text-display-lg-mobile font-bold text-primary">{item.value}</div>
                          <div className="font-label-md text-on-surface-variant">{item.label}</div>
                        </div>
                        {i < 2 && <span className="text-display-lg-mobile font-bold text-outline-variant mx-2">:</span>}
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold">
                        DR
                      </div>
                      <div>
                        <div className="font-label-md text-on-surface">Technician: David R.</div>
                        <div className="text-xs text-on-surface-variant flex items-center">
                          <span className="material-symbols-outlined text-xs mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>
                            star
                          </span>
                          4.9 (240 reviews)
                        </div>
                      </div>
                    </div>
                    <button className="text-primary font-label-md hover:underline flex items-center">
                      Reschedule <span className="material-symbols-outlined ml-1">chevron_right</span>
                    </button>
                  </div>
                </div>
                <div className="md:w-72 relative min-h-[200px]">
                  <div className="absolute inset-0 bg-secondary-container/20">
                    <div className="w-full h-full bg-surface-container-low flex items-center justify-center text-on-surface-variant text-sm">
                      Map View
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/85 backdrop-blur-[24px] p-3 rounded-xl border border-white/20">
                    <div className="flex items-center space-x-2 text-primary font-bold text-sm">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                      </span>
                      <span>Track Technician Live</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-primary text-on-primary rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-container/30 rounded-full blur-3xl" />
                <div className="relative z-10 space-y-stack-sm">
                  <div className="font-label-md opacity-80 uppercase tracking-widest">Membership Status</div>
                  <h3 className="font-headline-md text-headline-md">Elite Service Tier</h3>
                  <p className="text-body-md opacity-90">
                    You have saved <span className="font-bold">$420</span> this year on service calls.
                  </p>
                </div>
                <div className="relative z-10 pt-8 space-y-4">
                  <div className="flex justify-between text-xs font-bold uppercase">
                    <span>Service Points</span>
                    <span>2,400 / 3,000</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-full w-[80%] rounded-full shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
                  </div>
                  <button className="w-full py-3 bg-white text-primary font-bold rounded-lg hover:bg-secondary-fixed transition-colors">
                    View Perks
                  </button>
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
                      {dashboardTwoServiceHistory.map((row) => (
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
