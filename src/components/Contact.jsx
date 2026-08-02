import { cloneElement, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import ServiceAreaMap from './LazyServiceAreaMap';
import { contactDetails, serviceAreas } from '../data/siteContent';
import { submitLead } from '../api/client';

const cityOptions = [...serviceAreas.filter((area) => area !== 'Nearby Areas'), 'Other'];

const defaultValues = {
  fullName: '',
  phone: '',
  email: '',
  city: '',
  cityOther: '',
  vehicleMake: '',
  vehicleModel: '',
  vehicleYear: '',
  vehicleCondition: '',
  message: '',
  preferredContactMethod: 'phone',
  consent: false,
};

export default function Contact() {
  const [successMessage, setSuccessMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues, mode: 'onTouched' });

  const selectedCity = watch('city');

  const onSubmit = async (values) => {
    setSuccessMessage('');
    setSubmitError('');
    try {
      const { cityOther, ...rest } = values;
      const city = values.city === 'Other' ? cityOther : values.city;
      await submitLead({ ...rest, city });
      reset(defaultValues);
      setSuccessMessage('Thanks. Your request has been received and our team will contact you shortly.');
    } catch (error) {
      setSubmitError(
        error?.response?.data?.message || 'Something went wrong while sending your request. Please try again.',
      );
    }
  };

  return (
    <AnimatedSection id="contact" className="bg-white" direction="up">
      {() => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Contact"
            title="Request your free quote in minutes"
            description="The contact area balances trust signals, direct contact details, and a conversion-focused form built with validation."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <div className="premium-card rounded-[2rem] p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-blue">Company Information</p>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">MapleCash4Cars</h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
                  Premium scrap car buying across Canada with fair offers, free towing, and responsible vehicle recycling.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {contactDetails.map((detail) => {
                    const Icon = detail.icon;

                    return (
                      <div key={detail.label} className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-1 hover:shadow-soft">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-sky text-brand-blue">
                            <Icon />
                          </span>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">{detail.label}</p>
                            {detail.href ? (
                              <a href={detail.href} className="text-sm font-semibold text-slate-950 transition hover:text-brand-blue">
                                {detail.value}
                              </a>
                            ) : (
                              <p className="text-sm font-semibold text-slate-950">{detail.value}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <ServiceAreaMap height={288} />
                </div>
              </div>
            </div>

            <div className="premium-card rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-soft backdrop-blur-xl sm:p-6">
              <div className="rounded-[1.6rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.88),rgba(232,242,255,0.82))] p-5 shadow-soft backdrop-blur-xl sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-blue">Get a Quote</p>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Tell us about your vehicle</h3>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full Name" error={errors.fullName?.message}>
                      <input {...register('fullName', { required: 'Please enter your full name.' })} />
                    </Field>
                    <Field label="Phone" error={errors.phone?.message}>
                      <input {...register('phone', { required: 'Please enter a phone number.' })} />
                    </Field>
                    <Field label="Email" error={errors.email?.message}>
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Please enter your email address.',
                          pattern: { value: /^\S+@\S+$/i, message: 'Please enter a valid email address.' },
                        })}
                      />
                    </Field>
                    <Field label="City" error={errors.city?.message}>
                      <select {...register('city', { required: 'Please choose your city.' })}>
                        <option value="">Select your city</option>
                        {cityOptions.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </Field>
                    {selectedCity === 'Other' ? (
                      <Field label="Enter Your City" error={errors.cityOther?.message}>
                        <input
                          {...register('cityOther', {
                            required: selectedCity === 'Other' ? 'Please enter your city.' : false,
                          })}
                        />
                      </Field>
                    ) : null}
                    <Field label="Vehicle Make" error={errors.vehicleMake?.message}>
                      <input {...register('vehicleMake', { required: 'Please enter the vehicle make.' })} />
                    </Field>
                    <Field label="Vehicle Model" error={errors.vehicleModel?.message}>
                      <input {...register('vehicleModel', { required: 'Please enter the vehicle model.' })} />
                    </Field>
                    <Field label="Vehicle Year" error={errors.vehicleYear?.message}>
                      <input inputMode="numeric" {...register('vehicleYear', { required: 'Please enter the vehicle year.' })} />
                    </Field>
                    <Field label="Vehicle Condition" error={errors.vehicleCondition?.message}>
                      <select {...register('vehicleCondition', { required: 'Please choose a condition.' })}>
                        <option value="">Select condition</option>
                        <option value="running">Running</option>
                        <option value="not-running">Not Running</option>
                        <option value="accident">Accident Damage</option>
                        <option value="flood">Flood Damage</option>
                        <option value="scrap">Scrap / Junk</option>
                      </select>
                    </Field>
                  </div>

                  <Field label="Message" error={errors.message?.message}>
                    <textarea rows={4} {...register('message', { required: 'Please add a short message.' })} />
                  </Field>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Preferred Contact Method" error={errors.preferredContactMethod?.message}>
                      <select {...register('preferredContactMethod', { required: 'Please choose a contact method.' })}>
                        <option value="phone">Phone</option>
                        <option value="email">Email</option>
                        <option value="text">Text Message</option>
                      </select>
                    </Field>

                    <label className="flex items-start gap-3 rounded-[1.2rem] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                        {...register('consent', { required: 'Please agree to be contacted.' })}
                      />
                      <span>
                        I agree to be contacted about my quote and confirm the details I submitted are accurate.
                        {errors.consent?.message ? <span className="mt-1 block text-xs font-medium text-red-500">{errors.consent.message}</span> : null}
                      </span>
                    </label>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-green px-6 py-4 text-sm font-semibold text-white shadow-premium transition disabled:cursor-wait disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
                    <FiSend />
                  </motion.button>

                  {successMessage ? (
                    <div className="rounded-2xl border border-brand-green/20 bg-brand-green/10 px-4 py-3 text-sm font-medium text-brand-green">
                      {successMessage}
                    </div>
                  ) : null}

                  {submitError ? (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                      {submitError}
                    </div>
                  ) : null}
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      {cloneElement(children, {
        className:
          'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10',
      })}
      {error ? <span className="mt-2 block text-xs font-medium text-red-500">{error}</span> : null}
    </label>
  );
}