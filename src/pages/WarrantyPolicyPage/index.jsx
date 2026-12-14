import { PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import Flex from "./Flex.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Primebook Warranty Policy - Product Warranty & Support",
  "html": {
    "lang": "en"
  },
  "body": {
    "class": "clashdisplay_c1487a77-module__0HKxfq__variable switzer_f22882c6-module__AnaBfa__variable nippo_e7dc406f-module__GBTyDq__variable neuething_eed77e7a-module__hEdWTW__variable antialiased"
  },
  "styles": [
    {
      "href": "/css/76960f6a635f29d4.css",
      "media": ""
    },
    {
      "href": "/css/41679ca795addc4c.css",
      "media": ""
    }
  ]
};

const rounded2xlData = [
  {"text1": "450+", "text2": "Service centers across India"},
  {"text1": "18,000+", "text2": "Pincodes covered"},
  {"text1": "12 months", "text2": "Warranty from purchase"},
  {"text1": "1–6 days", "text2": "Replacement shipping"},
];

function Rounded2xl({ text1, text2 }) {
  return (
    <div className="rounded-2xl border border-prime-neon/25 bg-prime-neon/5 px-5 py-6 text-center">
      <dt className="font-prime-display text-3xl font-semibold text-prime-neon sm:text-4xl">
        {text1}
      </dt>
      <dd className="mt-2 text-sm leading-snug text-white/60">
        {text2}
      </dd>
    </div>
  );
}

const flex2Data = [
  {"text1": "Damage caused due to accidental drops or impact"},
  {"text1": "Cracked screens or broken components"},
  {"text1": "Damage resulting from improper handling of the device"},
];

function Flex2({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-sm leading-relaxed text-white/70">
      <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-[#bc7f39]" />
      <span>
        {text1}
      </span>
    </li>
  );
}

const flex3Data = [
  {"text1": "Device damage caused by house pests, rodents, or pets"},
  {"text1": "Damage due to exposure to liquids or spillage of any kind"},
  {"text1": "Water logging or moisture exposure"},
  {"text1": "Exposure to extreme temperatures or harsh environmental conditions"},
];

function Flex3({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-sm leading-relaxed text-white/70">
      <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-[#bc7f39]" />
      <span>
        {text1}
      </span>
    </li>
  );
}

const flex4Data = [
  {"text1": "Abnormal voltage supply"},
  {"text1": "Power surges or electrical disturbances"},
  {"text1": "Lightning strikes"},
  {"text1": "Natural disasters or other acts of God"},
];

function Flex4({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-sm leading-relaxed text-white/70">
      <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-[#bc7f39]" />
      <span>
        {text1}
      </span>
    </li>
  );
}

export default function WarrantyPolicyPage() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <main>
        <section className="relative overflow-hidden pt-24 pb-8 xl:h-dvh xl:pt-0 xl:pb-0">
          <div
            className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12 xl:mt-20 xl:h-[calc(100dvh-5rem)] xl:items-stretch"
          >
            <div className="order-2 w-full lg:order-2 xl:h-full">
              <picture>
                <source
                  media="(min-width: 1024px)"
                  srcSet="/site-assets/cb614b3e3ce647e74147.webp"
                  width="892"
                  height="860"
                 />
                <img
                  src="/site-assets/0e3b32a1fe78dc6aa48d.webp"
                  alt="Primebook customer carrying a Primebook laptop"
                  width="1080"
                  height="1350"
                  fetchPriority="high"
                  decoding="async"
                  className="mx-auto h-auto w-full max-w-md object-contain lg:max-w-none lg:object-right-bottom xl:h-full"
                 />
              </picture>
            </div>
            <div
              className="order-1 flex flex-col justify-center px-5 text-center sm:px-6 lg:order-1 lg:pl-8 lg:text-left"
            >
              <span
                className="font-prime-display font-medium text-[9px] sm:text-[11px] lg:text-sm leading-tight uppercase tracking-[0.3em] text-prime-neon"
              >
                {"Support & Warranty"}
              </span>
              <h1
                className="font-prime-display font-semibold text-3xl sm:text-5xl lg:text-7xl leading-tight mt-2.5 text-balance text-white !leading-[0.95] lg:mt-4"
              >
                Primebook Warranty Policy
              </h1>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-5 text-pretty text-white/70"
              >
                Every Primebook is backed by a 12-month warranty and a nationwide service network. Here is how claims work, what is covered, and what falls outside warranty protection.
              </p>
            </div>
          </div>
        </section>
        <section className="pt-4 pb-20 sm:pt-6 lg:pt-24">
          <div className="mx-auto w-full max-w-7xl px-2 sm:px-2 lg:px-8 !px-6 sm:!px-8 lg:!px-8">
            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {rounded2xlData.map((item, index) => (
                <Rounded2xl key={index} {...item} />
              ))}
            </dl>
            <h2
              className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug mt-16 text-white sm:mt-20"
            >
              How a warranty claim works
            </h2>
            <div
              className="mt-10 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16"
            >
              <div>
                <div className="sticky top-24 lg:top-32">
                  <span
                    className="block font-prime-display text-4xl font-semibold leading-none tabular-nums text-prime-neon drop-shadow-[0_0_35px_rgba(183,255,0,0.45)] sm:text-7xl lg:text-[7rem] xl:text-[8rem]"
                  >
                    01
                  </span>
                </div>
              </div>
              <Flex />
            </div>
            <div className="mt-14 border-t border-white/10 pt-12 sm:mt-32 sm:pt-20">
              <h2
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-white"
              >
                Primebook Warranty Exclusions
              </h2>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-3xl text-pretty text-white/60"
              >
                The Primebook warranty shall not be applicable in certain situations where the damage or malfunction is caused by factors outside normal usage conditions. Warranty coverage will not apply under the following circumstances.
              </p>
              <div
                className="mt-10 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16"
              >
                <div>
                  <div className="sticky top-24 lg:top-32">
                    <div className="flex flex-col items-start gap-3">
                      <span
                        className="flex size-12 items-center justify-center rounded-xl bg-[#bc7f39]/15 sm:size-14"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-shield-x size-7 text-[#bc7f39] sm:size-8"
                          aria-hidden="true"
                        >
                          <path
                            d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                           />
                          <path d="m14.5 9.5-5 5" />
                          <path d="m9.5 9.5 5 5" />
                        </svg>
                      </span>
                      <span
                        className="font-prime-heading text-sm uppercase tracking-[0.2em] text-[#bc7f39] lg:text-base"
                      >
                        Not covered
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-16 sm:gap-20">
                  <article
                    data-index="5"
                    className="transition-all duration-700 ease-out translate-y-8 opacity-0"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#bc7f39]/15"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-shield-off size-5 text-[#bc7f39]"
                          aria-hidden="true"
                        >
                          <path d="m2 2 20 20" />
                          <path
                            d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71"
                           />
                          <path
                            d="M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264"
                           />
                        </svg>
                      </span>
                      <div>
                        <h3
                          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-[#bc7f39]"
                        >
                          Physical Damage or Misuse
                        </h3>
                        <div>
                          <div
                            className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
                          >
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Warranty claims will not be accepted in cases involving physical damage to the product. This includes, but is not limited to:
                            </p>
                            <ul className="mt-4 max-w-2xl space-y-2">
                              {flex2Data.map((item, index) => (
                                <Flex2 key={index} {...item} />
                              ))}
                            </ul>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Additionally, warranty will not apply if the device has been tampered with, opened, or repaired by unauthorized persons.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Any repair attempts carried out by individuals or service centers not authorized by Primebook will immediately void the warranty.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Misuse of the device, negligent operation, or reckless handling that results in product damage will also make the warranty invalid.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                  <article
                    data-index="6"
                    className="transition-all duration-700 ease-out translate-y-8 opacity-0"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#bc7f39]/15"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-droplets size-5 text-[#bc7f39]"
                          aria-hidden="true"
                        >
                          <path
                            d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"
                           />
                          <path
                            d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"
                           />
                        </svg>
                      </span>
                      <div>
                        <h3
                          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-[#bc7f39]"
                        >
                          Environmental or External Damage
                        </h3>
                        <div>
                          <div
                            className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
                          >
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Warranty coverage will not apply if the device has been affected by environmental factors or external conditions beyond normal operating usage. Examples include:
                            </p>
                            <ul className="mt-4 max-w-2xl space-y-2">
                              {flex3Data.map((item, index) => (
                                <Flex3 key={index} {...item} />
                              ))}
                            </ul>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Any malfunction resulting from these factors will be considered outside the scope of warranty coverage.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                  <article
                    data-index="7"
                    className="transition-all duration-700 ease-out translate-y-8 opacity-0"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#bc7f39]/15"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-cable size-5 text-[#bc7f39]"
                          aria-hidden="true"
                        >
                          <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
                          <path d="M17 21v-2" />
                          <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
                          <path d="M21 21v-2" />
                          <path d="M3 5V3" />
                          <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
                          <path d="M7 5V3" />
                        </svg>
                      </span>
                      <div>
                        <h3
                          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-[#bc7f39]"
                        >
                          Improper Charger or Accessory Usage
                        </h3>
                        <div>
                          <div
                            className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
                          >
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Primebook devices are supplied with accessories such as power adapters and charging cables that are specifically designed for use with Primebook products.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              These accessories are intended exclusively for use with Primebook devices and are not designed to function as universal charging devices for other electronics, even if those devices use similar connectors such as USB-C.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Users are strongly advised to use the provided charger and accessories only with the Primebook device.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Connecting the Primebook charger or accessories to third-party devices may cause compatibility issues or damage due to differences in electrical specifications or power requirements.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Primebook shall not be held responsible for any damage caused to third-party devices, equipment, or accessories resulting from the use of Primebook chargers, cables, or accessories with products other than Primebook devices.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                  <article
                    data-index="8"
                    className="transition-all duration-700 ease-out translate-y-8 opacity-0"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#bc7f39]/15"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-zap size-5 text-[#bc7f39]"
                          aria-hidden="true"
                        >
                          <path
                            d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
                           />
                        </svg>
                      </span>
                      <div>
                        <h3
                          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-[#bc7f39]"
                        >
                          Electrical or Natural Causes
                        </h3>
                        <div>
                          <div
                            className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
                          >
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Warranty coverage does not include defects or damage resulting from circumstances beyond reasonable control. Such situations may include:
                            </p>
                            <ul className="mt-4 max-w-2xl space-y-2">
                              {flex4Data.map((item, index) => (
                                <Flex4 key={index} {...item} />
                              ))}
                            </ul>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Any damage arising from these events will not be covered under the Primebook warranty policy.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                  <article
                    data-index="9"
                    className="transition-all duration-700 ease-out translate-y-8 opacity-0"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft"
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-calendar-clock size-5 text-prime-neon"
                          aria-hidden="true"
                        >
                          <path d="M16 14v2.2l1.6 1" />
                          <path d="M16 2v4" />
                          <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
                          <path d="M3 10h5" />
                          <path d="M8 2v4" />
                          <circle cx="16" cy="16" r="6" />
                        </svg>
                      </span>
                      <div>
                        <h3
                          className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
                        >
                          Warranty Period Limitation
                        </h3>
                        <div>
                          <div
                            className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
                          >
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              The Primebook warranty is valid for 12 months from the date of purchase.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              The purchase date will be determined based on the proof of purchase provided by the customer, such as an invoice or purchase receipt.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              Once the warranty period has expired, the warranty will automatically be discontinued.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              This applies regardless of whether the product has been actively used or has remained unused during the warranty period.
                            </p>
                            <p
                              className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                            >
                              After the warranty period ends, any repairs or servicing required for the device may be subject to applicable service charges.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
            <div
              className="mt-20 rounded-3xl border border-prime-neon/25 bg-prime-neon/5 px-6 py-8 text-center sm:px-10 sm:py-10"
            >
              <h2
                className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-balance text-white"
              >
                Need help with a warranty claim?
              </h2>
              <p
                className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mx-auto mt-3 max-w-xl text-pretty text-white/70"
              >
                Reach the Primebook support team on WhatsApp between 10 AM and 7 PM, or download the full warranty policy for reference.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="https://wa.me/919667413981"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp with Primebook support"
                  className="font-prime-body px-4 py-2 text-sm bg-prime-neon text-prime-black border border-prime-neon hover:bg-transparent hover:text-prime-neon active:text-prime-neon active:bg-transparent transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-message-circle size-4"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
                     />
                  </svg>
                  Chat on WhatsApp
                </a>
                <a
                  href="https://www.primebook.in/docs/Primebook-Warranty-Policy.pdf"
                  download=""
                  aria-label="Download PDF of the Primebook Warranty Policy"
                  className="font-prime-body px-4 py-2 text-sm border border-prime-neon text-prime-neon hover:bg-prime-neon hover:text-prime-black active:bg-prime-neon active:text-prime-black transition-colors duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-download size-4"
                    aria-hidden="true"
                  >
                    <path d="M12 15V3" />
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                  </svg>
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <RelativeFooter />
    </PageFrame>
  );
}
