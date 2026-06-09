import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import EmergencyBar from '../../components/layout/EmergencyBar';
import Footer from '../../components/layout/Footer';
import MobileMenu from '../../components/ui/MobileMenu/MobileMenu';
import { bookableServices, timeSlots, stepLabels, navLinks } from '../../data/book-service';

const bookingSchema = z.object({
  service: z.string().min(1, 'Please select a service'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time slot'),
  priority: z.string().min(1, 'Please select a priority level'),
  address: z.string().min(1, 'Service address is required'),
  fullName: z.string().min(1, 'Full name is required'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[\d\s\-().+]{7,}$/, 'Please enter a valid phone number'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const services = bookableServices;

const stepFields: Record<number, (keyof BookingFormData)[]> = {
  1: ['service'],
  2: ['date', 'time'],
  3: ['priority'],
  4: ['address', 'fullName', 'phone'],
};

export default function BookServicePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<BookingFormData>({
    mode: 'onChange',
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: '',
      date: '',
      time: '',
      priority: 'Standard',
      address: '',
      fullName: '',
      phone: '',
    },
  });

  const selectedService = watch('service');
  const selectedDate = watch('date');
  const selectedTime = watch('time');
  const priority = watch('priority');

  const servicePrice = services.find((s) => s.name === selectedService)?.price ?? 0;
  const priorityPrice = priority === 'Emergency' ? 75 : 0;
  const total = servicePrice + priorityPrice;

  const handleNavigate = async (dir: number) => {
    const next = step + dir;
    if (dir > 0) {
      const fields = stepFields[step];
      const valid = await trigger(fields);
      if (!valid) return;
    }
    if (next < 1 || next > 4) {
      if (next > 4) {
        setShowSuccess(true);
      }
      return;
    }
    setStep(next);
  };

  const handleSelectService = (name: string) => {
    setValue('service', name, { shouldValidate: true });
    setTimeout(() => handleNavigate(1), 300);
  };

  const handleSelectDate = (date: string) => setValue('date', date, { shouldValidate: true });
  const handleSelectTime = (time: string) => setValue('time', time, { shouldValidate: true });
  const handleSetPriority = (level: string) => setValue('priority', level, { shouldValidate: true });

  return (
    <>
      <nav className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 w-full max-w-container-max mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                water_drop
              </span>
            </div>
            <Link to="/" className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
              FlowFix
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
                  {['Services', 'Reviews', 'About'].map((l) => (
              <a key={l} href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center space-x-3">
            <span className="hidden lg:block text-primary font-semibold">(800) FLOW-FIX</span>
            <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary/90 transition-all active:scale-95">
              Book Now
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors"
              aria-label="Open menu"
              type="button"
            >
              <span className="material-symbols-outlined text-on-surface text-2xl">menu</span>
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} links={navLinks} />

      <main className="pt-8 pb-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-8">
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-sm p-6 md:p-10">
              <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-container-high -z-10 -translate-y-1/2" />
                <div
                  className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 transition-all duration-500"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md transition-colors ${
                        s <= step ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant border-2 border-transparent'
                      }`}
                    >
                      {s}
                    </div>
                    <span className={`font-label-md text-label-md ${s <= step ? 'text-primary' : 'text-on-surface-variant'}`}>
                      {['Service', 'Schedule', 'Priority', 'Details'][s - 1]}
                    </span>
                  </div>
                ))}
              </div>

              {step === 1 && (
                <section>
                  <div className="mb-8">
                    <h2 className="font-headline-md text-headline-md text-on-surface mb-2">What can we help you with?</h2>
                    <p className="text-on-surface-variant font-body-md">
                      Select the service type that best matches your current situation.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {services.map((svc) => {
                      const isSelected = selectedService === svc.name;
                      return (
                        <button
                          key={svc.name}
                          onClick={() => handleSelectService(svc.name)}
                          className={`group p-6 border rounded-xl bg-white transition-all flex flex-col items-center text-center gap-4 ${
                            isSelected ? 'border-primary bg-primary-container/5' : 'border-outline-variant/40 hover:border-primary hover:bg-primary-container/5'
                          }`}
                          type="button"
                        >
                          <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
                              isSelected ? 'bg-primary-container text-white' : 'bg-surface-container-low group-hover:bg-primary-container group-hover:text-white'
                            }`}
                          >
                            <span className="material-symbols-outlined scale-150">{svc.icon}</span>
                          </div>
                          <span className="font-title-lg text-title-lg font-semibold">{svc.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.service && (
                    <p className="mt-3 text-error text-body-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[18px]">error</span>
                      {errors.service.message}
                    </p>
                  )}
                </section>
              )}

              {step === 2 && (
                <section>
                  <div className="mb-8">
                    <h2 className="font-headline-md text-headline-md text-on-surface mb-2">When should we arrive?</h2>
                    <p className="text-on-surface-variant font-body-md">
                      Our technicians work 24/7. Choose a window that fits your schedule.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <div className="bg-surface p-4 rounded-xl border border-outline-variant/20">
                        <div className="flex items-center justify-between mb-4 px-2">
                          <span className="font-title-lg font-bold">November 2024</span>
                          <div className="flex gap-2">
                            <button className="p-1 hover:bg-surface-container rounded" type="button">
                              <span className="material-symbols-outlined">chevron_left</span>
                            </button>
                            <button className="p-1 hover:bg-surface-container rounded" type="button">
                              <span className="material-symbols-outlined">chevron_right</span>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 text-center text-label-md font-bold text-on-surface-variant mb-2">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => (
                            <div key={d}>{d}</div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {Array.from({ length: 35 }, (_, i) => {
                            const day = i - 3;
                            if (day < 1 || day > 31) return <div key={i} className="h-10" />;
                            const dateStr = `Nov ${day}`;
                            return (
                              <button
                                key={i}
                                onClick={() => handleSelectDate(dateStr)}
                                className={`h-10 flex items-center justify-center rounded-lg transition-colors ${
                                  selectedDate === dateStr
                                    ? 'bg-primary text-white font-bold shadow-md'
                                    : 'hover:bg-primary-container/10'
                                }`}
                                type="button"
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      {errors.date && (
                        <p className="mt-2 text-error text-body-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[18px]">error</span>
                          {errors.date.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-4">
                      <span className="block font-title-lg font-semibold">Available Slots</span>
                      <div className="grid grid-cols-2 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => handleSelectTime(slot)}
                            className={`p-3 border rounded-lg text-center transition-all font-body-md ${
                              selectedTime === slot
                                ? 'bg-primary text-white border-primary'
                                : 'border-outline-variant/40 hover:bg-primary hover:text-white'
                            }`}
                            type="button"
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      {errors.time && (
                        <p className="mt-2 text-error text-body-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[18px]">error</span>
                          {errors.time.message}
                        </p>
                      )}
                    </div>
                  </div>
                </section>
              )}

              {step === 3 && (
                <section>
                  <div className="mb-8">
                    <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Set Job Priority</h2>
                    <p className="text-on-surface-variant font-body-md">
                      Need immediate attention? Upgrade to Emergency status for priority dispatch.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div
                      onClick={() => handleSetPriority('Standard')}
                      className={`flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${
                        priority === 'Standard' ? 'border-primary bg-primary/5' : 'border-outline-variant/30 hover:border-primary'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-4">
                        <span className="material-symbols-outlined">schedule</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-title-lg font-bold">Standard Arrival</h3>
                        <p className="text-on-surface-variant">Scheduled for your selected window. Included in service fee.</p>
                      </div>
                      <div className="text-on-surface-variant font-bold">+$0</div>
                    </div>
                    <div
                      onClick={() => handleSetPriority('Emergency')}
                      className={`flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${
                        priority === 'Emergency'
                          ? 'border-tertiary-container bg-tertiary-container/5'
                          : 'border-outline-variant/30 hover:border-tertiary-container'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-full bg-tertiary-container/10 flex items-center justify-center text-tertiary-container mr-4">
                        <span className="material-symbols-outlined">emergency</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-title-lg font-bold text-tertiary">24/7 Emergency Dispatch</h3>
                        <p className="text-on-surface-variant">
                          Arrival within 60 minutes. Direct line to senior tech.
                        </p>
                      </div>
                      <div className="text-tertiary font-bold">+$75</div>
                    </div>
                    {priority === 'Emergency' && (
                      <div className="p-4 bg-tertiary-container text-on-tertiary-container rounded-lg border border-tertiary/20 flex items-start gap-3">
                        <span className="material-symbols-outlined mt-1">info</span>
                        <p className="text-body-md">
                          By selecting Emergency Dispatch, your request will be broadcast to all available mobile units
                          immediately. An emergency surcharge applies.
                        </p>
                      </div>
                    )}
                  </div>
                  {errors.priority && (
                    <p className="mt-3 text-error text-body-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[18px]">error</span>
                      {errors.priority.message}
                    </p>
                  )}
                </section>
              )}

              {step === 4 && (
                <section>
                  <div className="mb-8">
                    <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Finalize Details</h2>
                    <p className="text-on-surface-variant font-body-md">Where should we send the technician?</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1 md:col-span-2">
                      <label htmlFor="address" className="block text-label-md font-label-md text-on-surface-variant mb-2">
                        Service Address
                      </label>
                      <div className="relative">
                        <input
                          id="address"
                          {...register('address')}
                          className={`w-full p-4 border rounded-lg focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all ${
                            errors.address ? 'border-error' : 'border-outline-variant/40'
                          }`}
                          placeholder="Start typing your address..."
                          type="text"
                        />
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                          location_on
                        </span>
                      </div>
                      {errors.address && (
                        <p className="mt-1 text-error text-body-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[18px]">error</span>
                          {errors.address.message}
                        </p>
                      )}
                    </div>
                    <div className="col-span-1">
                      <label htmlFor="fullName" className="block text-label-md font-label-md text-on-surface-variant mb-2">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        {...register('fullName')}
                        className={`w-full p-4 border rounded-lg focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all ${
                          errors.fullName ? 'border-error' : 'border-outline-variant/40'
                        }`}
                        placeholder="John Doe"
                        type="text"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-error text-body-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[18px]">error</span>
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>
                    <div className="col-span-1">
                      <label htmlFor="phone" className="block text-label-md font-label-md text-on-surface-variant mb-2">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        {...register('phone')}
                        className={`w-full p-4 border rounded-lg focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all ${
                          errors.phone ? 'border-error' : 'border-outline-variant/40'
                        }`}
                        placeholder="(555) 000-0000"
                        type="tel"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-error text-body-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[18px]">error</span>
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <div className="h-48 rounded-xl bg-surface-container-low overflow-hidden relative border border-outline-variant/20">
                        <div className="w-full h-full flex items-center justify-center text-on-surface-variant text-sm bg-surface-container-low">
                          Map Preview
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="p-3 bg-white shadow-xl rounded-full border-2 border-primary">
                            <span
                              className="material-symbols-outlined text-primary"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              person_pin_circle
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              <div className="flex items-center justify-between pt-8 border-t border-outline-variant/20 mt-8">
                <button
                  onClick={() => handleNavigate(-1)}
                  className={`flex items-center gap-2 text-on-surface-variant font-semibold hover:text-primary transition-colors ${
                    step === 1 ? 'invisible' : ''
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  Back
                </button>
                <button
                  onClick={() => handleNavigate(1)}
                  className="bg-primary text-white px-10 py-3 rounded-lg font-bold shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 active:scale-95 transition-all"
                  type="button"
                >
                  {step === 4 ? 'Book Appointment' : 'Continue'}
                </button>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 bg-surface-container-low border border-outline-variant/20 rounded-xl p-8 space-y-6">
              <h3 className="font-title-lg text-title-lg font-bold pb-4 border-b border-outline-variant/20">
                Booking Summary
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <span className="text-label-md text-on-surface-variant uppercase tracking-wider">Service Type</span>
                    <span className="font-bold">{selectedService || 'Not Selected'}</span>
                  </div>
                  <span className="font-bold text-primary">${servicePrice}.00</span>
                </div>
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <span className="text-label-md text-on-surface-variant uppercase tracking-wider">Arrival Window</span>
                    <span className="font-bold">
                      {selectedTime ? `${selectedDate}, ${selectedTime}` : 'Pending selection...'}
                    </span>
                  </div>
                </div>
                {priority === 'Emergency' && (
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className="text-label-md text-on-surface-variant uppercase tracking-wider">Priority Level</span>
                      <span className="font-bold text-tertiary">Emergency</span>
                    </div>
                    <span className="font-bold text-tertiary">+${priorityPrice}.00</span>
                  </div>
                )}
              </div>
              <div className="pt-6 border-t-2 border-dashed border-outline-variant/40 space-y-4">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>Labor Est.</span>
                  <span>Calculated at site</span>
                </div>
                <div className="flex justify-between items-center text-headline-md font-bold">
                  <span>Total Due</span>
                  <span className="text-primary">${total}.00</span>
                </div>
              </div>
              <div className="p-4 bg-primary-container/10 rounded-lg border border-primary/10">
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-primary">verified_user</span>
                  <div>
                    <p className="text-label-md font-bold text-primary">FlowFix Guarantee</p>
                    <p className="text-body-md text-on-surface-variant">
                      All work is licensed, insured, and guaranteed for 12 months.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {showSuccess && (
        <div className="fixed inset-0 z-[100] bg-surface/95 backdrop-blur-md flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-10 text-center space-y-6 scale-100 opacity-100 transition-all duration-500">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 emergency-pulse">
              <span
                className="material-symbols-outlined text-white text-5xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
            </div>
            <h2 className="font-display-lg text-headline-md font-extrabold text-on-surface">You&apos;re All Set!</h2>
            <p className="text-on-surface-variant font-body-lg">
              Booking confirmed for{' '}
              <span className="font-bold text-primary">{selectedDate || 'Nov 4th'}</span>. A senior technician has been
              dispatched and is reviewing your case.
            </p>
            <div className="bg-surface-container p-6 rounded-xl text-left space-y-2">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Ref ID:</span>
                <span className="font-bold">#FF-88219</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">ETA:</span>
                <span className="font-bold text-tertiary">35 - 50 mins</span>
              </div>
            </div>
            <Link
              to="/dashboard2"
              className="block w-full bg-primary text-white py-4 rounded-xl font-bold text-title-lg hover:shadow-xl transition-all text-center"
            >
              Track Arrival
            </Link>
            <a href="#" className="block text-primary font-semibold">
              Need to cancel? Call us now
            </a>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
