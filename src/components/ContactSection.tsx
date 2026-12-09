import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface FormErrors {
  fullName?: string;
  estateName?: string;
  email?: string;
  phone?: string;
}

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [estateName, setEstateName] = useState('');
  const [acreage, setAcreage] = useState('500 – 1,500 Acres');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [crops, setCrops] = useState('Wheat, Cotton & Sugarcane');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (estateName.trim().length < 2) {
      next.estateName = 'Please enter your estate or holding name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (phone.trim().replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-surface-container">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <p className="font-body text-[13px] font-semibold text-primary">
            Estate Deployment &amp; Walkthrough
          </p>
          <h2 className="font-headline text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] font-bold text-on-surface [text-wrap:balance]">
            Deploy AgriOS on your estate before the next crop cycle.
          </h2>
          <p className="font-body text-[16px] leading-[1.6] text-on-surface-container-low">
            Our agricultural systems team configures your Chak parcel boundaries, tenure share
            rules, and RS-232 weighbridge integration within 10 business days.
          </p>

          <dl className="mt-4 pt-6 border-t border-outline-variant flex flex-col gap-3 text-[14px]">
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-on-surface">Regional Offices</dt>
              <dd className="text-on-surface-variant">Lahore · Jhang · Sargodha</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-on-surface">Tenure Models Supported</dt>
              <dd className="text-on-surface-variant">Owner, Batai Sharecrop, Cash Lease</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-on-surface">Hardware Compatibility</dt>
              <dd className="text-on-surface-variant">Android Field Tablets &amp; RS-232 Scales</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-surface border border-outline rounded-xl p-6 md:p-8">
          {submitted ? (
            <div className="py-8 flex flex-col items-start gap-4" role="status">
              <CheckCircle2 className="w-9 h-9 text-success" aria-hidden="true" />
              <h3 className="font-headline text-[22px] font-bold text-on-surface">
                Walkthrough Request Confirmed
              </h3>
              <p className="font-body text-[15px] leading-[1.6] text-on-surface-container-low">
                Thank you, <span className="font-semibold text-on-surface">{fullName}</span>. Our
                onboarding lead for <span className="font-semibold text-on-surface">{estateName}</span>{' '}
                ({acreage}) will reach out to <span className="font-mono text-[14px]">{email}</span>{' '}
                within one business day with a tailored Chak P&amp;L walkthrough.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEstateName('');
                  setEmail('');
                  setPhone('');
                }}
                className="min-h-[44px] px-4 py-2 rounded border border-outline bg-surface-container text-on-surface font-label text-[14px] font-semibold hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Tariq Mahmood"
                  className="min-h-[46px] rounded border border-outline bg-surface-container px-3.5 text-[15px] text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                />
                {errors.fullName && (
                  <span className="text-[12px] font-medium text-error">{errors.fullName}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-on-surface">
                  Estate / Holding Name
                </span>
                <input
                  type="text"
                  value={estateName}
                  onChange={(e) => setEstateName(e.target.value)}
                  placeholder="e.g. Indus Basin Holdings"
                  className="min-h-[46px] rounded border border-outline bg-surface-container px-3.5 text-[15px] text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                />
                {errors.estateName && (
                  <span className="text-[12px] font-medium text-error">{errors.estateName}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-on-surface">
                  Work Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="director@estate.pk"
                  className="min-h-[46px] rounded border border-outline bg-surface-container px-3.5 text-[15px] text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                />
                {errors.email && (
                  <span className="text-[12px] font-medium text-error">{errors.email}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-on-surface">
                  Phone / WhatsApp
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                  className="min-h-[46px] rounded border border-outline bg-surface-container px-3.5 text-[15px] text-on-surface tabular-nums focus-visible:outline-2 focus-visible:outline-primary"
                />
                {errors.phone && (
                  <span className="text-[12px] font-medium text-error">{errors.phone}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-on-surface">
                  Managed Acreage
                </span>
                <select
                  value={acreage}
                  onChange={(e) => setAcreage(e.target.value)}
                  className="min-h-[46px] rounded border border-outline bg-surface-container px-3.5 text-[15px] text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <option>250 – 500 Acres</option>
                  <option>500 – 1,500 Acres</option>
                  <option>1,500 – 5,000 Acres</option>
                  <option>5,000+ Acres (Multi-Estate)</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-on-surface">
                  Primary Crop Mix
                </span>
                <input
                  type="text"
                  value={crops}
                  onChange={(e) => setCrops(e.target.value)}
                  className="min-h-[46px] rounded border border-outline bg-surface-container px-3.5 text-[15px] text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                />
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-label text-[15px] font-semibold cursor-pointer"
                >
                  Request Estate Walkthrough
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
