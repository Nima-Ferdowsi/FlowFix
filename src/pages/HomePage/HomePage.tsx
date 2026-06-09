import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmergencyBar from '../../components/layout/EmergencyBar';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ChatWidget from '../../components/ui/ChatWidget';
import { homeFeatures } from '../../data/home-features';

export default function HomePage() {
  const [showEmergency, setShowEmergency] = useState(true);

  return (
    <>
      {showEmergency && <EmergencyBar onClose={() => setShowEmergency(false)} />}
      <Navbar emergencyVisible={showEmergency} />

      <section className="relative min-h-[90vh] flex items-center pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Professional plumber in a modern kitchen environment"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3F1gUX2rWj7WiYsehvNuvqwnIOaVvZKw8yffo8CTmTNZMI0K99fM9CsaN4TN33k-5oBHIvxWp5HfXAIjPTnDj7c5fqVxky2PAoiSldNbZd4jo8zS7Lg1dlcKVtvOOvYcuZVS4BPn7xs_W8OVJA6UVLEBHbb8CBCgHTu7ekuh1DVZRDDxyCC5HaKY_0D_twni5a2aOB04zWLvcK0SlMQP1eMOTKKHbQ2MNYgpAlduvCIQ56C4It66byhB8cwD-laBQoqHLUoEHjYU"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent" />
        </div>
        <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="max-w-2xl">
            <div className="mt-10 inline-flex items-center px-4 py-1 rounded-full bg-primary-container/10 text-primary border border-primary/20 mb-6">
              <span className="material-symbols-outlined text-sm mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              <span className="text-label-md">Local Trusted Professionals</span>
            </div>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight">
              Expert Plumbing at Your Doorstep.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-lg">
              Fast, Reliable, 24/7 Emergency Service. Local pros you can trust for everything from leaky faucets to major
              repairs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="bg-primary text-on-primary px-8 py-4 rounded-lg font-title-lg text-title-lg shadow-lg hover:shadow-primary/20 transition-all scale-100 active:scale-95 text-center"
              >
                Schedule Now
              </Link>
              <button className="bg-tertiary-container text-on-tertiary-container px-8 py-4 rounded-lg font-title-lg text-title-lg border-2 border-tertiary/20 emergency-pulse flex items-center justify-center gap-2">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  emergency_home
                </span>
                Emergency Service
              </button>
            </div>
            <div className="mt-16 flex flex-wrap items-center gap-8 opacity-90">
              <div className="flex items-center gap-2">
                <div className="flex text-tertiary">
                  {[1, 2, 3, 4].map((i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star_half
                  </span>
                </div>
                <span className="font-bold text-on-surface">4.9 Stars on Google</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified_user
                </span>
                <span className="font-semibold text-on-surface-variant">BBB Accredited A+</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  security
                </span>
                <span className="font-semibold text-on-surface-variant">Licensed &amp; Insured</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-padding bg-surface-container-low" id="services">
        <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-stack-lg text-center">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-4">Our Professional Services</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">
              Modern solutions for all your plumbing needs, delivered with precision and care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-gutter">
            <div className="md:col-span-2 md:row-span-2 glass-card p-10 rounded-xl border border-outline-variant/30 flex flex-col justify-between group cursor-pointer hover:shadow-xl transition-all">
              <div>
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl">plumbing</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">Drain Cleaning</h3>
                <p className="text-on-surface-variant font-body-lg">
                  Clogged drains are no match for our high-tech hydro-jetting equipment. We ensure your pipes are clear
                  and flowing perfectly.
                </p>
              </div>
              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  Video Inspection Included
                </li>
                <li className="flex items-center gap-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  Safe for all pipe types
                </li>
              </ul>
            </div>
            <div className="glass-card p-8 rounded-xl border border-outline-variant/30 group cursor-pointer hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-primary flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">water_heater</span>
              </div>
              <h4 className="font-title-lg text-title-lg mb-2">Water Heaters</h4>
              <p className="text-on-surface-variant text-sm">Repair and installation of tankless and traditional units.</p>
            </div>
            <div className="glass-card p-8 rounded-xl border border-outline-variant/30 group cursor-pointer hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-primary flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">leak_remove</span>
              </div>
              <h4 className="font-title-lg text-title-lg mb-2">Leak Detection</h4>
              <p className="text-on-surface-variant text-sm">Precision ultrasonic detection to find leaks behind walls.</p>
            </div>
            <div className="md:col-span-2 bg-tertiary-container text-on-tertiary-container p-8 rounded-xl flex items-center justify-between group cursor-pointer">
              <div className="max-w-xs">
                <h4 className="font-headline-md-mobile text-headline-md-mobile font-bold mb-2">24/7 Emergency</h4>
                <p className="opacity-90">
                  Pipe bursts or sewage backups? We arrive within 60 minutes, guaranteed.
                </p>
              </div>
              <span className="material-symbols-outlined text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                emergency
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-padding bg-surface">
        <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
            {homeFeatures.map((item) => (
              <div key={item.title} className="text-center p-8">
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <h3 className="font-title-lg text-title-lg mb-4">{item.title}</h3>
                <p className="text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[400px] w-full bg-surface-dim overflow-hidden">
        <div className="absolute inset-0 bg-secondary-fixed/20 flex items-center justify-center">
          <img
            className="w-full h-full object-cover grayscale contrast-125 opacity-30"
            alt="Service area map of Austin, Texas"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ3t-cb9hfV-XF7cdQbR6Kd9sNUqH8aIAUrK4yX-orEkvf22dbrOOAsXhYp4vry4RtvTuPwF-jDlqNjj0IvfylVgAmKO81Ui9JcTn8K26N6YTLlBL1inFbsrCdtGWtvanqtawlfmw0XXT08kKj1e1lMTmqGuyTSsc77g6LtYWSX4u3sVN1Ae-EgspaMM1R_tKpM1XaEW70VbN1SMaIZ8FCL3nzqFAs7jWuI21iHaGP2XLNUHLjQYHHQSYnpwoO5_u1aUH--8drIOM"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass-card p-10 rounded-2xl shadow-2xl text-center max-w-md border border-white/50">
              <h3 className="font-headline-md text-headline-md mb-4 text-primary">Serving Your Community</h3>
              <p className="text-on-surface-variant mb-6">
                We have technicians dispatched throughout the greater metro area right now.
              </p>
              <div className="flex items-center justify-center gap-4 text-primary font-bold">
                <span className="flex h-3 w-3 rounded-full bg-green-500 animate-ping" />
                12 Trucks Currently Active
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </>
  );
}
