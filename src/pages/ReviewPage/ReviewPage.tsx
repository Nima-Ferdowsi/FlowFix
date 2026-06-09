import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';
import { zodResolver } from '@hookform/resolvers/zod';
import EmergencyBar from '../../components/layout/EmergencyBar';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ChatWidget from '../../components/ui/ChatWidget';
import { initialReviews, tagColors } from '../../data/reviews';

const tags = ['All Reviews', ...Array.from(new Set(initialReviews.map((r) => r.tag)))];

const reviewSchema = z.object({
  stars: z.number().min(1, 'Please select a rating'),
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(50, 'Name is too long'),
  service: z.string().trim().min(1, 'Please select a service'),
  review: z.string().trim().min(10, 'Review must be at least 10 characters').max(1000, 'Review is too long'),
});

type ReviewForm = z.infer<typeof reviewSchema>;

export default function ReviewPage() {
  const [showEmergency, setShowEmergency] = useState(true);
  const [activeTag, setActiveTag] = useState('All Reviews');
  const [reviews, setReviews] = useState(initialReviews);
  const [modalOpen, setModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ReviewForm>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { stars: 0, name: '', service: '', review: '' },
  });

  const stars = watch('stars');

  const filteredReviews =
    activeTag === 'All Reviews' ? reviews : reviews.filter((r) => r.tag === activeTag);

  const onSubmit = (data: ReviewForm) => {
    const newReview = {
      stars: data.stars,
      time: 'Just now',
      text: `"${data.review}"`,
      name: data.name,
      tag: data.service,
      tagColor: tagColors[reviews.length % tagColors.length],
      src: '',
    };
    setReviews([newReview, ...reviews]);
    reset();
    setModalOpen(false);
  };

  return (
    <>
      {showEmergency && <EmergencyBar onClose={() => setShowEmergency(false)} />}
      <Navbar emergencyVisible={showEmergency} />

      <main className="pt-10">
        <section className="py-section-padding px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
            <div className="space-y-stack-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/10 text-primary rounded-full font-label-md text-label-md">
                <span
                  className="material-symbols-outlined text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                Verified Customer Service
              </div>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                Trusted by thousands of neighbors.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                At FlowFix, we pride ourselves on precision and punctuality. Read what our clients say about our
                professional plumbing solutions.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex flex-col">
                  <span className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary">
                    4.9/5
                  </span>
                  <div className="flex text-tertiary">
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star_half
                    </span>
                  </div>
                  <span className="font-label-md text-label-md text-outline">Based on 2,400+ reviews</span>
                </div>
                <div className="h-16 w-px bg-outline-variant/30 hidden md:block" />
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mb-1 flex items-center justify-center bg-white shadow-sm border border-outline-variant/20">
                      <img
                        alt="Google logo"
                        className="w-6 h-6"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIEA0dNa3Q8TAMHppY_cABpV_8NowappRwjhqgKxPckM6gtEIJe338ttAC4Y9tVJCLFnsdndpAZdnFySZxiQ3yM71m3TZtn2B6TXSVBeMlTqnLsCkOoyVmDvcZC6KRDT6LYyZpGN-zmxlN9-yWCBFcPayRExSVsywfi6STgQshG7mh-it8K-pOzUw8yqafImoyyyxtnnn5zbul--qsSD1SYEK_NDyO2ZH2HFEulKsnQEzB602UmGm3hw-FBa3pBY64NhIOcyOM8CQ"
                      />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-outline">Google</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mb-1 flex items-center justify-center bg-white shadow-sm border border-outline-variant/20">
                      <img
                        alt="Yelp logo"
                        className="w-8 h-8"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRx7TkYshhtSUTL39JPOknmzepWrg0wFO9ti4xjXy9FDz20oidTpNrtDOXiWp7wIrZWaD7xArRHn6j4j2SH0RjCBZUzynDv4bTNuaAYTCcEenhjeU2olNCNpHbJgoAtJXSZF43YJ2zq7GJ6YbViknb1dxWlHlteC58VFCOjhxrLwPeJRo9_LfGkTCO3Z0CHaAlw0YJP7eAtH1Qfp97P_LEHGOaWJPTAHfIVJ-6Wtneopz8ClzrDyLW-5LRi-I18ejrItHbShXwd-0"
                      />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-outline">Yelp</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block h-[500px]">
              <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3" />
              <img
                alt="Professional Plumber Service"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-xl border border-white/50"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUM4W-ma06Hlt0Ac5W5N6gwJySMt0IAAhAv9_RxBS-dwLxBF1x9Z-Vkg2iHl0EO-QFJGGz2IVKyVfi0WyKVRO_uSM1TUkWWwcX438fwmzJq-yPigbxmCLuNu-nSMSs6hNeWeSzKnMlIZOBYId2HMbTAV6usv7udF4e0r8KGw250Rut4DTIECdL4jeHXT7cbpJ7c6DZpDdIt12zAF92efXwzodncJKamcEJiQ0uhco5aY_llJGRThvsbB8lWXFJfbifV_iK1bOmB24"
              />
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl shadow-lg border border-outline-variant/20 max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container font-bold">
                    SM
                  </div>
                  <div>
                    <p className="text-sm font-bold">Sarah Miller</p>
                    <p className="text-[10px] text-outline uppercase tracking-tighter">Verified Customer</p>
                  </div>
                </div>
                <p className="text-xs italic text-on-surface-variant leading-relaxed">
                  "Best emergency service I've ever used. They arrived in 20 mins!"
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-stack-lg px-margin-mobile md:px-margin-desktop bg-surface-container-lowest">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-gutter">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`px-6 py-2 rounded-full font-label-md text-label-md transition-colors ${
                    activeTag === tag
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-outline-variant/30'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {/* <div className="relative w-full md:w-80">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
              <input
                className="w-full pl-12 pr-4 py-2 bg-white border border-outline-variant rounded-full focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Search reviews..."
                type="text"
              />
            </div> */}
          </div>
        </section>

        <section className="py-section-padding px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filteredReviews.map((review, index) => (
              <div
                key={index}
                className={`glass-card p-8 rounded-2xl border ${
                  index === 1
                    ? 'border-primary/20 shadow-sm bg-primary/[0.02] lg:scale-105 z-10'
                    : 'border-outline-variant/30 shadow-sm hover:shadow-md'
                } transition-all flex flex-col`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex text-tertiary">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-lg"
                        style={{ fontVariationSettings: i <= review.stars ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-outline font-label-md uppercase">{review.time}</span>
                </div>
                <p className="font-body-md text-on-surface mb-6 leading-relaxed flex-grow">{review.text}</p>
                <div className="pt-6 border-t border-outline-variant/20">
                  <div className="flex items-center gap-4">
                    {review.src ? (
                      <img
                        alt={`${review.name} profile`}
                        className="w-12 h-12 rounded-full object-cover border-2 border-primary/10"
                        src={review.src}
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                        {review.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-on-surface">{review.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold uppercase tracking-wider ${review.tagColor}`}>
                          {review.tag}
                        </span>
                        <span className="w-1 h-1 bg-outline-variant rounded-full" />
                        <span className="text-xs text-outline font-label-md">Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-primary p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center text-on-primary">
              <span
                className="material-symbols-outlined text-5xl mb-4"
                style={{ fontVariationSettings: "'wght' 200" }}
              >
                rate_review
              </span>
              <h3 className="font-title-lg text-title-lg mb-2">Share Your Experience</h3>
              <p className="text-on-primary/80 mb-8 font-body-md">
                Your feedback helps us provide the best service in the city.
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="w-full bg-white text-primary py-4 rounded-xl font-bold hover:bg-surface-container-lowest transition-colors scale-95 active:scale-90 transform duration-200"
              >
                Leave a Review
              </button>
             
            </div>
          </div>
          <div className="mt-stack-lg text-center">
            <button className="inline-flex items-center gap-2 text-primary font-bold group">
              View 200+ More Reviews
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </section>

        <section className="py-stack-lg bg-surface-container-low overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <p className="text-center text-outline font-label-md uppercase tracking-widest mb-8">
              Recognized for Excellence
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-3xl">verified_user</span>
                <span className="font-bold">BBB Accredited</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-3xl">home_repair_service</span>
                <span className="font-bold">Angi Super Service</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-3xl">security</span>
                <span className="font-bold">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-3xl">emoji_events</span>
                <span className="font-bold">2023 Choice Award</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-8 right-8 z-[60]">
        <button className="bg-tertiary text-on-tertiary px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold animate-pulse hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined">call</span>
          EMERGENCY CALL
        </button>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-4">
          <div className="bg-surface rounded-t-2xl sm:rounded-2xl shadow-2xl border border-outline-variant/30 w-full max-w-lg max-h-[90dvh] sm:max-h-[90dvh] mx-0 sm:mx-4 flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 sm:p-5 border-b border-outline-variant/20 shrink-0">
              <h2 className="font-headline-md text-headline-md-mobile sm:text-headline-md">Leave a Review</h2>
              <button
                onClick={() => { setModalOpen(false); reset(); }}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto p-5 sm:p-6 space-y-4 sm:space-y-5">
              <div>
                <label className="font-label-md text-label-md text-on-surface-variant mb-2 block">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setValue('stars', s, { shouldValidate: true })}
                      className="text-3xl transition-colors"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{
                          fontVariationSettings: `'FILL' ${s <= stars ? 1 : 0}`,
                          color: s <= stars ? '#8e3c00' : '#c3c6d7',
                        }}
                      >
                        star
                      </span>
                    </button>
                  ))}
                </div>
                {errors.stars && <p className="text-error text-sm mt-1 font-label-md">{errors.stars.message}</p>}
              </div>
              <div>
                <label htmlFor="name" className="font-label-md text-label-md text-on-surface-variant mb-2 block">
                  Your Name
                </label>
                <input
                  id="name"
                  {...register('name')}
                  className={`w-full px-4 py-3 rounded-xl border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${errors.name ? 'border-error' : 'border-outline-variant'}`}
                  placeholder="e.g. John D."
                />
                {errors.name && <p className="text-error text-sm mt-1 font-label-md">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="service" className="font-label-md text-label-md text-on-surface-variant mb-2 block">
                  Service Needed
                </label>
                <select
                  id="service"
                  {...register('service')}
                  className={`w-full px-4 py-3 rounded-xl border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${errors.service ? 'border-error' : 'border-outline-variant'}`}
                >
                  <option value="">Select a service</option>
                  <option value="Emergency Repair">Emergency Repair</option>
                  <option value="Water Heater">Water Heater</option>
                  <option value="Installation">Installation</option>
                  <option value="Drain Service">Drain Service</option>
                  <option value="Kitchen Plumbing">Kitchen Plumbing</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Smart Installation">Smart Installation</option>
                  <option value="Commercial Service">Commercial Service</option>
                </select>
                {errors.service && <p className="text-error text-sm mt-1 font-label-md">{errors.service.message}</p>}
              </div>
              <div>
                <label htmlFor="review" className="font-label-md text-label-md text-on-surface-variant mb-2 block">
                  Your Review
                </label>
                <textarea
                  id="review"
                  {...register('review')}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none ${errors.review ? 'border-error' : 'border-outline-variant'}`}
                  placeholder="Share your experience at least 10 characters..."
                />
                {errors.review && <p className="text-error text-sm mt-1 font-label-md">{errors.review.message}</p>}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setModalOpen(false); reset(); }}
                  className="flex-1 py-3 rounded-xl border border-outline-variant font-semibold text-on-surface-variant hover:bg-surface-container transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-primary text-on-primary font-semibold hover:bg-primary-container transition-colors"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
      <ChatWidget />
    </>
  );
}
