import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmergencyBar from '../../components/layout/EmergencyBar';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ChatWidget from '../../components/ui/ChatWidget';
import { servicesPageCards } from '../../data/services-page';

const services = servicesPageCards;

export default function ServicesPage() {
  const navigate = useNavigate();
  const [showEmergency, setShowEmergency] = useState(true);

  const [activeTab, setActiveTab] = useState<'all' | 'residential' | 'commercial'>('all');

  const filteredServices = activeTab === 'all' ? services : services.filter((s) => s.category === activeTab);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {showEmergency && <EmergencyBar onClose={() => setShowEmergency(false)} />}
      <Navbar emergencyVisible={showEmergency} />

      <main className="pt-10">
        <section className="relative px-margin-mobile md:px-margin-desktop py-section-padding overflow-hidden">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
            <div className="z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md mb-6">
                FULL-SERVICE SOLUTIONS
              </span>
              <h1 className="font-display-lg text-display-lg text-on-surface mb-6 leading-[1.1]">
                Expert Plumbing <br /> <span className="text-primary">Without the Stress.</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-stack-lg">
                From leaky faucets to full commercial sewer replacements, FlowFix provides methodical, precision
                engineering for every pipe in your property.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={scrollToServices} className="bg-primary text-on-primary px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all hover:shadow-lg active:scale-95">
                  View All Services <span className="material-symbols-outlined">arrow_downward</span>
                </button>
                <button className="bg-tertiary-container text-on-tertiary-container px-8 py-4 rounded-lg font-semibold emergency-pulse flex items-center gap-2">
                  <span className="material-symbols-outlined">bolt</span> Emergency Call
                </button>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                className="w-full h-full object-cover"
                alt="Professional plumbing tools and equipment"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKxEc-3dkMUELs5qiDX1YtVDQM6EknmENtU9bxfSHlyGPpPhiDKZ_aU0PBbWQHhxwhCNXEUqfNTshhMbv7s9T6a3bPlaF_Wf5SBLmNX3-duoELew2uIN1AirPU8zq4pYQ14Ez_ZvXbqWFL4i2tbfwwl_aQw52K0jR-jAc1a1Fov_tsbSxWlzEMIs5FZW8KfuPqyS-XfD6p9HDcmeytB7aL4-nDi2w2ff-hQUREvVfFKFxPNbW4-VkbV-pvb0eBmxpVs449g8Tqskk"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass-card p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">verified</span>
                  </div>
                  <div>
                    <p className="font-title-lg text-title-lg text-on-surface">Licensed & Insured</p>
                    <p className="text-body-md text-on-surface-variant">Master Plumbers On-Site Daily</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-margin-mobile md:px-margin-desktop py-stack-lg bg-surface-container-low" id="services">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-stack-lg mb-12">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Our Specialized Services</h2>
                <p className="text-on-surface-variant font-body-md">
                  Precision solutions for residential and commercial needs.
                </p>
              </div>
              <div className="flex self-center md:self-auto p-1.5 bg-surface-container-highest rounded-xl gap-1">
                {(['all', 'residential', 'commercial'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2 rounded-lg font-semibold transition-all capitalize ${
                      activeTab === tab
                        ? 'bg-white shadow-sm text-primary'
                        : 'text-on-surface-variant hover:bg-white/50 font-medium'
                    }`}
                  >
                    {tab === 'all' ? 'All' : tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => (
                <div
                  key={service.title}
                  className="group bg-white rounded-2xl p-8 border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                >
                  {service.badge && (
                    <div
                      className={`absolute top-0 right-0 px-4 py-1 ${service.badgeColor} font-label-md text-[12px] rounded-bl-xl`}
                    >
                      {service.badge}
                    </div>
                  )}
                  <div
                    className={`h-14 w-14 rounded-xl ${service.iconBg} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}
                  >
                    <span className={`material-symbols-outlined ${service.iconColor} text-3xl`}>
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-title-lg text-title-lg mb-3">{service.title}</h3>
                  <p className="text-on-surface-variant mb-8 line-clamp-3">{service.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <p className="text-[12px] font-label-md text-on-surface-variant uppercase tracking-widest">
                        Starting at
                      </p>
                      <p className="font-display-lg text-[24px] text-primary">{service.price}</p>
                    </div>
                    <button onClick={() => navigate('/book')} className="h-12 w-12 rounded-full border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
              ))}
              {(activeTab === 'all' || activeTab === 'commercial') && (
              <div className="group bg-white rounded-2xl p-8 border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300 lg:col-span-2 overflow-hidden relative">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
                  <div>
                    <div className="h-14 w-14 rounded-xl bg-on-secondary-fixed/10 flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                      <span className="material-symbols-outlined text-on-secondary-fixed text-3xl">
                        apartment
                      </span>
                    </div>
                    <h3 className="font-title-lg text-title-lg mb-3">Commercial Infrastructure</h3>
                    <p className="text-on-surface-variant mb-8">
                      Heavy-duty systems for restaurants, industrial complexes, and office buildings. Annual maintenance
                      contracts and large-scale installs.
                    </p>
                    <div className="flex items-center gap-6">
                      <p className="font-semibold text-primary">Quotes by Project</p>
                      <button  onClick={() => navigate('/book')} className="bg-primary text-on-primary px-6 py-2 rounded-lg text-label-md font-bold">
                        Inquire
                      </button>
                    </div>
                  </div>
                  <div className="h-48 md:h-full rounded-xl overflow-hidden shadow-inner">
                    <img
                      className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                      alt="Industrial plumbing infrastructure"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE7tTrUI7TkTbwiybdcUi6CWdyIJ2we4t8nWRiMRg6ZB3rTYXON2CkrrsX4bVDxjbTPjx4ok3H3YRD_tsoHsEUEeiJLziCKNC99I3e19pYpm0sjchqw2IDjQZC7MzwOiipIICkY9bU0MEP7hM4MWEU63ERQhoRXLjdqo22lY5Gu0JG_zT4K-ye_w7tDaBb7I_6ILupeb64quNNMqF7eMycY36oseV_EkSjsB6MeRQk-9VZVqeIfgziuxwusiueebpUP2xFnS9U3d4"
                    />
                  </div>
                </div>
              </div>
              )}
              {(activeTab === 'all' || activeTab === 'residential') && (
              <div className="group bg-white rounded-2xl p-8 border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="h-14 w-14 rounded-xl bg-tertiary-container/10 flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-tertiary text-3xl">thermometer</span>
                </div>
                <h3 className="font-title-lg text-title-lg mb-3">Water Heater Systems</h3>
                <p className="text-on-surface-variant mb-8 line-clamp-3">
                  Installation and maintenance for tankless, hybrid, and traditional heaters. Improve your home's energy
                  efficiency significantly.
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-[12px] font-label-md text-on-surface-variant uppercase tracking-widest">
                      Starting at
                    </p>
                    <p className="font-display-lg text-[24px] text-primary">$499</p>
                  </div>
                  <button onClick={() => navigate('/book')} className="h-12 w-12 rounded-full border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-section-padding px-margin-mobile md:px-margin-desktop bg-surface-container-highest">
          <div className="max-w-container-max mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
              <div className="flex flex-col items-center text-center p-6">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">history</span>
                <h4 className="font-title-lg text-title-lg mb-2">On-Time Always</h4>
                <p className="text-body-md text-on-surface-variant">
                  We value your time. If we're late, you don't pay the dispatch fee.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">payments</span>
                <h4 className="font-title-lg text-title-lg mb-2">Upfront Pricing</h4>
                <p className="text-body-md text-on-surface-variant">
                  No hidden fees. You approve the price before we start any work.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">verified_user</span>
                <h4 className="font-title-lg text-title-lg mb-2">Lifetime Warranty</h4>
                <p className="text-body-md text-on-surface-variant">
                  We stand by our work with a 100% satisfaction guarantee.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">support_agent</span>
                <h4 className="font-title-lg text-title-lg mb-2">24/7 Availability</h4>
                <p className="text-body-md text-on-surface-variant">
                  Real people answer our phones, no matter when you call.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-section-padding px-margin-mobile md:px-margin-desktop overflow-hidden relative">
          <div className="max-w-container-max mx-auto bg-primary rounded-3xl p-12 md:p-20 relative overflow-hidden flex flex-col items-center text-center text-on-primary">
            <h2 className="font-display-lg text-display-lg mb-6 relative z-10">Ready to Fix Your Flow?</h2>
            <p className="text-body-lg max-w-2xl mb-10 relative z-10 opacity-90">
              Schedule a professional diagnostic visit today. Our master technicians are standing by to restore your
              property's plumbing system to peak condition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 relative z-10">
              <button className="bg-white text-primary px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-on-primary-container transition-all active:scale-95">
                Schedule Service
              </button>
              <button className="bg-primary-container border-2 border-white/20 text-white px-10 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
                Get a Free Estimate
              </button>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-6 right-6 z-[100] md:hidden">
        <button className="h-16 w-16 bg-tertiary text-on-tertiary rounded-full shadow-2xl flex items-center justify-center emergency-pulse">
          <span className="material-symbols-outlined text-3xl">phone_in_talk</span>
        </button>
      </div>

      <Footer />
      <ChatWidget />
    </>
  );
}
