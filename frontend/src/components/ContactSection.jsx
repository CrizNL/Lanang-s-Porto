import { useState } from "react";
import axios from "axios";
import { ArrowRight, MapPin, Mail, Phone, CheckCircle2 } from "lucide-react";
import { MatrixRain } from "@/components/ui/matrix-rain";

export default function ContactSection({ sections, profile, contactForm }) {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    const form = e.currentTarget;
    const payload = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    try {
      await axios.post("/api/contact", payload);
      setStatus({ ok: true, text: contactForm.successMsg });
      form.reset();
    } catch {
      setStatus({ ok: false, text: contactForm.fallbackMsg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="pt-16 md:pt-24 pb-24 md:pb-28 px-4 sm:px-6 md:px-8 relative z-10 w-full max-w-7xl mx-auto overflow-hidden"
    >
      {/* Ambient Matrix Rain Backdrop (Behind Form) */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[50%] z-0 overflow-hidden pointer-events-none opacity-15 lg:opacity-20 [mask-image:radial-gradient(ellipse_75%_65%_at_70%_50%,black_30%,transparent_85%)]">
        <MatrixRain
          color="#3cddc7"
          highlight="#e0fbf8"
          background="#090a10"
          density={0.45}
          fontSize={15}
          glow={2}
          speed={0.55}
          trail={0.93}
          pointerResponse={false}
          className="w-full h-full"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
        {/* Left Column: Headline, Map & Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="font-label-caps text-[12px] sm:text-[13px] text-tertiary bg-surface-container-high px-4 py-1.5 rounded-full inline-block w-max uppercase border border-white/10">
            {sections.contactBadge}
          </span>
          <h2 className="font-display-xl text-[36px] sm:text-[48px] md:text-[58px] font-bold text-on-surface leading-[1.08]">
            {sections.contactTitleLine1}
            <br />
            {sections.contactTitleLine2}
          </h2>
          <p className="font-body-lg text-[15px] sm:text-[17px] text-on-surface-variant max-w-md leading-relaxed">
            {sections.contactSubtitle}
          </p>

          {/* Tactical Vector Map Card for Bintaro Jaya Sektor VI, South Tangerang */}
          <a
            href={profile.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card dynamic-neon-frame group cursor-pointer rounded-2xl p-5 sm:p-6 relative overflow-hidden h-[190px] flex flex-col justify-end block bg-[#0c1113]"
          >
            {/* Subtle Map Grid & Road Vectors */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-35 group-hover:opacity-55 transition-opacity duration-500"
              viewBox="0 0 400 200"
              preserveAspectRatio="none"
            >
              <defs>
                <pattern id="mapgrid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(60,221,199,0.22)" strokeWidth="0.7" />
                </pattern>
              </defs>
              <rect width="400" height="200" fill="url(#mapgrid)" />
              <path d="M0 140 Q120 110 210 95 T400 60" fill="none" stroke="#c0c1ff" strokeWidth="2" strokeOpacity="0.45" />
              <path d="M75 0 Q135 85 190 200" fill="none" stroke="#3cddc7" strokeWidth="1.6" strokeOpacity="0.45" />
              <path d="M250 0 Q275 100 320 200" fill="none" stroke="#8e9192" strokeWidth="1.2" strokeOpacity="0.35" />
            </svg>

            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-90 z-10 pointer-events-none" />

            <div className="relative z-20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex items-center justify-center w-5 h-5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-tertiary shadow-[0_0_8px_#3cddc7]" />
                </div>
                <div className="min-w-0">
                  <div className="font-body-md text-[14px] sm:text-[15px] text-on-surface font-semibold truncate">
                    {profile.location}
                  </div>
                  <div className="text-[11px] text-on-surface-variant font-mono truncate">
                    Pondok Aren · 15224
                  </div>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 text-xs font-label-caps uppercase text-tertiary bg-black/60 px-3 py-1.5 rounded-full border border-tertiary/30">
                <MapPin className="w-3.5 h-3.5" />
                Maps
              </span>
            </div>
          </a>

          {/* Interactive Direct Channel List (from creative_contact_page Stitch Screen) */}
          <div className="mt-2 flex flex-col">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-between py-4 px-3 border-b border-outline-variant/60 hover:bg-surface-container/60 rounded-t-lg transition-colors"
            >
              <span className="flex items-center gap-3 font-headline-md text-[17px] sm:text-[20px] text-on-surface group-hover:text-tertiary transition-colors truncate">
                <Mail className="w-5 h-5 text-tertiary shrink-0" />
                <span className="truncate">{profile.email}</span>
              </span>
              <ArrowRight className="w-5 h-5 text-on-surface-variant group-hover:text-tertiary group-hover:translate-x-1.5 transition-all shrink-0" />
            </a>

            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 px-3 border-b border-outline-variant/60 hover:bg-surface-container/60 rounded-b-lg transition-colors"
            >
              <span className="flex items-center gap-3 font-headline-md text-[17px] sm:text-[20px] text-on-surface group-hover:text-tertiary transition-colors">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>{profile.phone}</span>
              </span>
              <ArrowRight className="w-5 h-5 text-on-surface-variant group-hover:text-tertiary group-hover:translate-x-1.5 transition-all shrink-0" />
            </a>
          </div>
        </div>

        {/* Right Column: Glassmorphic Contact Form */}
        <div className="lg:col-span-6 lg:col-start-7 lg:mt-10">
          <div className="glass-card neon-border-top-left dynamic-neon-frame rounded-[24px] p-6 sm:p-8 md:p-11">
            <form className="flex flex-col gap-7" onSubmit={handleSubmit}>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder=" "
                  required
                  className="block w-full appearance-none focus:outline-none bg-transparent border-0 border-b-2 border-outline-variant px-0 py-3 text-on-surface font-body-lg text-[17px] focus:ring-0 peer input-glow transition-colors duration-300"
                />
                <label
                  htmlFor="name"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-on-surface-variant font-body-md text-[15px] duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-tertiary"
                >
                  {contactForm.nameLabel}
                </label>
              </div>

              <div className="relative mt-2">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder=" "
                  required
                  className="block w-full appearance-none focus:outline-none bg-transparent border-0 border-b-2 border-outline-variant px-0 py-3 text-on-surface font-body-lg text-[17px] focus:ring-0 peer input-glow transition-colors duration-300"
                />
                <label
                  htmlFor="email"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-on-surface-variant font-body-md text-[15px] duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-tertiary"
                >
                  {contactForm.emailLabel}
                </label>
              </div>

              <div className="relative mt-2">
                <textarea
                  id="message"
                  name="message"
                  placeholder=" "
                  required
                  rows="4"
                  className="block w-full appearance-none focus:outline-none bg-transparent border-0 border-b-2 border-outline-variant px-0 py-3 text-on-surface font-body-lg text-[17px] focus:ring-0 peer input-glow transition-colors duration-300 resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-on-surface-variant font-body-md text-[15px] duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-tertiary"
                >
                  {contactForm.messageLabel}
                </label>
              </div>

              {status && (
                <div
                  className={`rounded-xl px-4 py-3 text-sm flex items-center gap-2 border ${
                    status.ok
                      ? "bg-tertiary/10 border-tertiary/40 text-tertiary"
                      : "bg-secondary/10 border-secondary/40 text-secondary"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 self-start bg-secondary-container text-white font-label-caps text-[13px] font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform duration-200 flex items-center gap-2 tracking-widest cursor-pointer disabled:opacity-60 shadow-[0_0_20px_rgba(49,49,192,0.45)]"
              >
                {submitting ? contactForm.sendingLabel : contactForm.submitLabel}
                <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
