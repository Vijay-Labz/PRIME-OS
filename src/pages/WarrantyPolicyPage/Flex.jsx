const flex2Data = [
  {"text1": "Distance from the service facility"},
  {"text1": "Courier network coverage"},
  {"text1": "Operational delays by logistics partners"},
];

function Flex2({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-sm leading-relaxed text-white/70">
      <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
      <span>
        {text1}
      </span>
    </li>
  );
}

export default function Flex() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <article data-index="0" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-message-circle size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path
                d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
               />
            </svg>
          </span>
          <div>
            <h3
              className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
            >
              Warranty Claim Process
            </h3>
            <div>
              <div
                className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
              >
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  To initiate a warranty claim, customers are required to connect with the Primebook support team through WhatsApp during official support hours, which are 10:00 AM to 7:00 PM.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  In order to process a warranty claim, it is mandatory for customers to follow and complete all troubleshooting steps provided by the Primebook support agent. These troubleshooting steps are designed to identify and resolve common issues remotely whenever possible. The support team may guide the customer through various diagnostic checks, software troubleshooting procedures, or hardware verification steps to determine the nature of the problem.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  A warranty claim can proceed only after the required troubleshooting steps have been completed and the support team determines that the issue cannot be resolved remotely.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Customers are expected to cooperate with the support team during this process and provide accurate information regarding the issue they are experiencing with their device. Failure to follow the instructed troubleshooting steps may delay or prevent the warranty claim process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
      <article data-index="1" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-map-pin size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path
                d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
               />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
          <div>
            <h3
              className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
            >
              Service Center Process
            </h3>
            <div>
              <div
                className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
              >
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  If the issue reported by the customer cannot be resolved through remote troubleshooting conducted via call or chat, Primebook will arrange a service center visit.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Primebook has a network of 450+ service centers across India, covering more than 18,000 pincodes.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  The customer will be guided to the nearest service center by the support team for device inspection and servicing.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Service timelines may vary depending on factors such as service center availability, location serviceability, and operational constraints.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Customers are advised to carry the device along with valid proof of purchase when visiting the service center.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
      <article data-index="2" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-wrench size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path
                d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"
               />
            </svg>
          </span>
          <div>
            <h3
              className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
            >
              Warranty Coverage and Repair Policy
            </h3>
            <div>
              <div
                className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
              >
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Primebook warranty coverage is limited strictly to repairing or rectifying the specific fault reported in the device.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Once the device is received at the service facility, the Primebook technical team will inspect and diagnose the issue. Based on the evaluation, the service team will determine the appropriate course of action required to resolve the problem.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  If the reported issue can be repaired, Primebook will perform the necessary repair to restore the device to proper working condition.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  In cases where the device cannot be repaired or where repair is not feasible, Primebook may provide a replacement device of equivalent condition.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Replacement devices are provided based on availability and may or may not include:
                </p>
                <ul className="mt-4 max-w-2xl space-y-2">
                  <li className="flex gap-3 font-prime-heading text-sm leading-relaxed text-white/70">
                    <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
                    <span>
                      Original packaging
                    </span>
                  </li>
                  <li className="flex gap-3 font-prime-heading text-sm leading-relaxed text-white/70">
                    <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
                    <span>
                      Accessories supplied with the original device
                    </span>
                  </li>
                </ul>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  The replacement device provided will be fully functional and inspected before dispatch.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Primebook reserves the right to determine whether a device will be repaired or replaced based on technical evaluation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
      <article data-index="3" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-truck size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
              <path d="M15 18H9" />
              <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
              <circle cx="17" cy="18" r="2" />
              <circle cx="7" cy="18" r="2" />
            </svg>
          </span>
          <div>
            <h3
              className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
            >
              Replacement Shipment Timeline
            </h3>
            <div>
              <div
                className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
              >
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  If a replacement device is issued, the shipment is generally dispatched through Primebook's authorized logistics partners.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  The estimated shipping time for replacement devices is typically between 1–6 business days, depending on the customer's delivery location and courier service availability.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Delivery timelines may vary due to factors such as:
                </p>
                <ul className="mt-4 max-w-2xl space-y-2">
                  {flex2Data.map((item, index) => (
                    <Flex2 key={index} {...item} />
                  ))}
                </ul>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Customers will be informed regarding the shipment once the replacement device has been dispatched.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
      <article data-index="4" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-clock size-5 text-prime-neon"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </span>
          <div>
            <h3
              className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug text-prime-neon"
            >
              Service Time Disclaimer
            </h3>
            <div>
              <div
                className="relative overflow-hidden transition-[max-height] duration-300 ease-out lg:!max-h-none"
              >
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Primebook will make every reasonable effort to ensure that repairs, replacements, and service requests are completed as quickly as possible.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  However, it must be clearly understood that Primebook does not guarantee a fixed or specific timeline for the completion of repairs, replacements, or servicing.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Factors such as technical evaluation requirements, spare part availability, service center operations, and other operational constraints may affect the overall turnaround time.
                </p>
                <p
                  className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed mt-4 max-w-2xl !text-base leading-relaxed text-white/70"
                >
                  Therefore, Primebook shall not be held liable for delays in service completion due to such factors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
