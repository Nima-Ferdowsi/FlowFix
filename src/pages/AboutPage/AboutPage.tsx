import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmergencyBar from '../../components/layout/EmergencyBar';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ChatWidget from '../../components/ui/ChatWidget';
import { teamMembers } from '../../data/team';

export default function AboutPage() {
  const [showEmergency, setShowEmergency] = useState(true);

  return (
    <>
      {showEmergency && <EmergencyBar onClose={() => setShowEmergency(false)} />}
      <Navbar emergencyVisible={showEmergency} />

      <main className="pt-10">
        <section className="px-margin-mobile md:px-margin-desktop py-section-padding max-w-container-max mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-gutter items-center">
            <div className="space-y-stack-lg">
              <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md uppercase tracking-wider">
                Our Story
              </span>
              <h1 className="font-display-lg text-display-lg leading-tight text-on-surface">
                20+ Years of Keeping Your Home Flowing.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Founded in 2004, FlowFix Plumbing began as a single-van operation with a simple mission: to provide the
                highest level of technical precision with the warmth of a local neighbor. Two decades later, we've grown
                into a premier service leader, but our heart remains rooted in the community we serve.
              </p>
              <div className="grid grid-cols-3 gap-stack-md pt-stack-md">
                <div className="text-center">
                  <p className="font-headline-md text-headline-md text-primary">20k+</p>
                  <p className="font-label-md text-label-md text-outline">Repairs Done</p>
                </div>
                <div className="text-center">
                  <p className="font-headline-md text-headline-md text-primary">24/7</p>
                  <p className="font-label-md text-label-md text-outline">Availability</p>
                </div>
                <div className="text-center">
                  <p className="font-headline-md text-headline-md text-primary">4.9</p>
                  <p className="font-label-md text-label-md text-outline">Avg Rating</p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/10 rounded-2xl -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              <img
                alt="Plumbing expertise"
                className="relative rounded-xl shadow-lg w-full h-[500px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgZURaQSRTXtIbn99uZ5iAyALDy4MFMMcHaoLRUwHeibHRW2-df0Kp-DrErUjCmdkKTJ4mFKrIEF6dkv7zeDY4QIe7Zh8jUSryl1LM1szieUh1GgHUpMNFjY-ioyBg8g0F6yO8DJaJkeZy7wpPtFcdz1yOyMiJ2daDo9UG5jxfjBliaxvkOiHUa2cGEBr5VktYw6uiFaNjeaNwrvJsjTXUDDELHK1ZKhlFVbYjGZCCpNeIT4_M8A_3vOK5eooF_lSyECrmD1rjwx0"
              />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low py-section-padding px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16 space-y-stack-sm">
              <h2 className="font-headline-md text-headline-md">Our Core Values</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">
                Precision isn't just about the pipes; it's about the entire experience we provide from the first call to
                the final inspection.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-gutter">
              <div className="bg-surface border border-outline-variant/30 p-stack-lg rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-stack-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">architecture</span>
                </div>
                <h3 className="font-title-lg text-title-lg mb-2">Precision</h3>
                <p className="text-on-surface-variant">
                  We measure twice and cut once. Our technical accuracy ensures that repairs don't just fix the
                  problem—they prevent future ones.
                </p>
              </div>
              <div className="bg-surface border border-outline-variant/30 p-stack-lg rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-stack-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
                <h3 className="font-title-lg text-title-lg mb-2">Integrity</h3>
                <p className="text-on-surface-variant">
                  Honest pricing and transparent communication. We only recommend the work that truly needs to be done,
                  with no hidden fees.
                </p>
              </div>
              <div className="bg-surface border border-outline-variant/30 p-stack-lg rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-stack-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <h3 className="font-title-lg text-title-lg mb-2">Speed</h3>
                <p className="text-on-surface-variant">
                  Emergency doesn't wait. Our dispatch system ensures a licensed technician is at your door in record
                  time when every second counts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-gutter">
            <div className="max-w-xl">
              <h2 className="font-headline-md text-headline-md">Meet the Experts</h2>
              <p className="text-on-surface-variant mt-stack-sm">
                Our team consists of Master Plumbers and seasoned technicians who treat every home like their own.
              </p>
            </div>
            <button className="text-primary font-semibold flex items-center gap-2 hover:underline">
              Join Our Team <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {teamMembers.map((member) => (
              <div key={member.name} className="group">
                <div className="overflow-hidden rounded-xl mb-stack-md">
                  <img
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    src={member.src}
                  />
                </div>
                <h4 className="font-title-lg text-title-lg">{member.name}</h4>
                <p className="text-primary font-label-md text-label-md">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface py-12 border-y border-outline-variant/20">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <p className="text-center font-label-md text-label-md text-outline uppercase tracking-[0.2em] mb-8">
              Fully Licensed & Accredited
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 hover:opacity-100 transition-opacity">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-primary">verified</span>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">STATE LICENSED</span>
                  <span className="text-xs">#PLB-992031</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-primary">gpp_good</span>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">INSURED & BONDED</span>
                  <span className="text-xs">$2M Liability</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-primary">workspace_premium</span>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">MASTER PLUMBER</span>
                  <span className="text-xs">Certified Board</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-4xl text-primary">eco</span>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">GREEN CERTIFIED</span>
                  <span className="text-xs">Eco-Tech 2024</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="grid md:grid-cols-12 gap-gutter items-center">
            <div className="md:col-span-7 relative">
              <img
                alt="Community involvement"
                className="rounded-2xl shadow-lg h-[400px] w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm45C9WJMwiPTgaoJZdT13z9LMadBTNGG7iNialR3zjZEYfVLDPL5DxOe1UhlZtVyvxMbiFiQGNrWeWcNsRwhhqp-71iJ_8q7_IRtEIidaWu7U2D6Aj3oPs05_L7S8dU15I1FZ4Z3mnzk54rnM3DK5kFMaPeITsRtKwnnO_x0Wmw2d4IP5D22O1QoMz2ryCnDyKpAB269vVxuim7MwnUA_ipjV5l2Mci8jxu0e1GnuNNI93ej9DNZiG5NSK7i9BarYhb3bYGV42qA"
              />
              <div className="absolute -bottom-6 -right-6 bg-tertiary-container text-on-tertiary-container p-6 rounded-xl shadow-lg hidden lg:block max-w-xs">
                <p className="font-title-lg text-title-lg">FlowFix Local Fund</p>
                <p className="text-sm mt-2">
                  1% of all revenue is donated to local youth sports and community infrastructure projects.
                </p>
              </div>
            </div>
            <div className="md:col-span-5 space-y-stack-md lg:pl-gutter">
              <h2 className="font-headline-md text-headline-md">More Than Just Plumbing.</h2>
              <p className="text-on-surface-variant">
                We believe that a strong business is a pillar of a strong community. From sponsoring Little League teams
                to providing free plumbing repairs for local shelters, our commitment goes beyond the kitchen sink. We're
                proud to be a part of the fabric of this city.
              </p>
              <ul className="space-y-stack-sm">
                <li className="flex items-center gap-3 text-on-surface">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  Annual 'Clear Pipes' Charity Run
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  Youth Apprenticeship Program
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  Emergency Assistance for Seniors
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="bg-primary rounded-3xl p-12 relative overflow-hidden text-center text-on-primary">
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '40px 40px',
                }}
              />
            </div>
            <div className="relative z-10 space-y-stack-md max-w-2xl mx-auto">
              <h2 className="font-display-lg text-display-lg leading-tight">
                Ready to experience the FlowFix difference?
              </h2>
              <p className="text-primary-fixed opacity-90 text-body-lg">
                Our technicians are standing by to provide the professional, precision service your home deserves.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-stack-md">
                <Link
                  to="/book"
                  className="bg-white text-primary px-8 py-3 rounded-lg font-bold text-lg hover:shadow-xl transition-shadow scale-95 active:scale-90 transition-transform"
                >
                  Book a Service
                </Link>
                <button className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors">
                  Call (800) FLOW-FIX
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-8 right-8 z-[100] group">
        <button className="bg-tertiary text-on-tertiary flex items-center gap-3 px-6 py-4 rounded-full shadow-2xl emergency-pulse hover:scale-105 active:scale-95 transition-all duration-300">
          <span
            className="material-symbols-outlined animate-pulse"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            e911_emergency
          </span>
          <span className="font-bold tracking-tight">EMERGENCY SOS</span>
        </button>
      </div>

      <Footer />
      <ChatWidget />
    </>
  );
}
