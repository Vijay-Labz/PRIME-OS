import MaxW2xl from "./MaxW2xl.jsx";

const flex2Data = [
  {"text1": "User Information. When you visit our Website or make a purchase or sign up for Our newsletter, we may collect personal information such as your name, email address, phone number, shipping address, billing address, and shopping information including items you view, put in Your cart or add to Your wish list and payment details and other related information."},
  {"text1": "Usage Data. We may collect information about how you interact with Our Website, including your activity, preferences, and engagement with the Website."},
  {"text1": "Non-Personal Information. We collect non-personal information during Website visits, including domain, host, IP address, operating system, browser type, and internet service provider. This information is not personally identifiable."},
  {"text1": "Permitted Information. Where you opt to provide any device permissions such as contact list, photos, camera, location, microphone, SMS, storage, and phone calls, the Company may retrieve, retain and use the data sourced through such device permissions."},
  {"text1": "Automatic Information. For enhanced Website responsiveness, we utilize cookies and electronic tools to gather data on individual interests. This includes server logs with details like web requests, IP addresses, browser type, language, date, time, and unique browser identifiers primarily for user authentication."},
  {"text1": "Mobile. When accessing the Website via mobile, we may obtain location and device information, using it to provide service-related suggestions if needed."},
  {"text1": "User Communications. Emails and other communications sent to us are retained to process inquiries, respond to requests, and enhance services."},
  {"text1": "Interactions. We collect data about how you use Primebook products. In some instances, this includes information you provide directly, such as when conducting searches. In other cases, this may include data we generate, such as error reports."},
];

function Flex2({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-base leading-relaxed text-white/70">
      <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
      <span>
        {text1}
      </span>
    </li>
  );
}

const flex3Data = [
  {"text1": "The provided list is illustrative, not exhaustive."},
  {"text1": "Publicly available information is not considered sensitive."},
  {"text1": "We do not ensure the accuracy or moderation of such content but reserve the right to remove offensive, discriminatory, or inappropriate material at our discretion."},
];

function Flex3({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-base leading-relaxed text-white/70">
      <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
      <span>
        {text1}
      </span>
    </li>
  );
}

const flex4Data = [
  {"text1": "To provide you with the Services in order to perform our contract with You, including but not limited to, processing your payments, fulfilling Your orders, sending notifications to You related to Your account, purchases, returns, exchanges or other transactions, to create, maintain and otherwise manage Your account, to arrange for shipping, facilitate any returns and exchanges and to enable You to post reviews."},
  {"text1": "Facilitating your access to various features within the Website."},
  {"text1": "Personalizing Your experience, enhancing Website features, and improving user-friendliness."},
  {"text1": "Aggregating and anonymizing the gathered information to create statistical or analytical insights tailored to the requirements of the User."},
  {"text1": "Complying with our Privacy Policy and applicable laws in information processing."},
  {"text1": "Utilizing market research for product/service refinement and marketing purposes."},
  {"text1": "Addressing criminal activities, fraud, and breaches of the Company's Terms."},
  {"text1": "Analyzing information to suggest relevant products/services and improve Website functionality."},
  {"text1": "Contacting you, customizing communication, and using provided email for updates and information."},
  {"text1": "Preventing fraud, and illegal activities, and protecting Website security and integrity."},
  {"text1": "Allowing customized messages from professionals, and partners, and publishing user-provided testimonials or reviews."},
  {"text1": "Complying with legal obligations, and government authorities, resolving disputes, and troubleshooting."},
];

function Flex4({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-base leading-relaxed text-white/70">
      <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
      <span>
        {text1}
      </span>
    </li>
  );
}

const flex5Data = [
  {"text1": "is in the public domain or comes into the public domain through no wrongful act on the part of the Company; or"},
  {"text1": "is already known to the Company and/or its representatives as evidenced by their records at the time of disclosure by the User; or"},
  {"text1": "is received by the Company and/or its representatives on a non-confidential basis from a third party; or"},
  {"text1": "is received by the Company and/or its representatives from a third party without breach of any agreement by the Company; or"},
  {"text1": "is independently developed by the Company and/or its representatives without breach hereunder; or"},
  {"text1": "is approved for release by written authorization of the User; or"},
  {"text1": "is required to be disclosed by applicable laws or regulations, order of the court of competent jurisdiction or an appropriately empowered governmental, statutory or regulatory agency or under the rules of any stock exchange. In such a case of compelled disclosure, the Company will provide reasonable prior notice to the User and will request a protective order."},
];

function Flex5({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-base leading-relaxed text-white/70">
      <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
      <span>
        {text1}
      </span>
    </li>
  );
}

export default function Flex() {
  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <article data-index="0" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-file-text size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path
                d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
               />
              <path d="M14 2v5a1 1 0 0 0 1 1h5" />
              <path d="M10 9H8" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Introduction
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            Floydwiz Technologies Private Limited, a private limited company with its registered office at 59 Ground Floor, Kundan Nagar, Laxmi Nagar, New Delhi-110092, India (hereinafter shall be referred to as “Company”, “Primebook”, “We”, “Us”, “Our” and terms of similar meanings) owns and operates the website ("Website"). The Company through the Website provides a range of services including but not limited to, providing access to products, operating system, digital devices, educational tools, software solutions, and customer support to enhance the digital learning experience (“Services”).
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We are committed to protecting and upholding your privacy. This Privacy Policy describes how Primebook, in conjunction with the Terms, collects, uses, and protects your personal information while using its Website and other services. By clicking the “I agree” button and submitting your personal information, or in the case of minors, the submission of personal information by a parent or guardian, or with their permission, you acknowledge and accept the terms of this Privacy Policy.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            This Privacy Policy does not apply to the websites of Our business partners, corporate affiliates, or any other third parties, even if their websites are linked to Our Website. We recommend You review the respective privacy statements of the other parties with whom You interact.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            By accessing the Website or otherwise using the Services or the Website, You (hereinafter referred to as “You”, “Your”, “User”, “Guest/s” as applicable) expressly consent to Our collection, storage, use and disclosure of the Information (as defined hereunder) in accordance with the terms of this Privacy Policy.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            As We update, improve and expand the Website, this Privacy Policy may change at Our sole discretion without notice, so please refer to it periodically as You will be deemed to be governed by the terms of such modified Privacy Policy, as it comes into effect from time to time. By using Our Website, You are deemed to have read, acknowledged and accepted all the provisions stated in this Privacy Policy, including any changes that We may make from time to time.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Please note: all information in this privacy notice applies to You unless otherwise indicated. In this Privacy Policy the term ‘Personal Data’ shall mean any data about an individual/ organisation/ company who is identifiable by or in relation to such data.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We encourage You to carefully peruse this Privacy Policy in conjunction with any supplementary and more detailed information that may be presented to You on various occasions when We gather or handle Personal Data on the Website. This will ensure that You are cognizant of the methods and objectives underlying the processing of Your Personal Data.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            The terms capitalized and used herein but not defined shall have the meaning as ascribed to them in the Terms.
          </p>
        </div>
      </article>
      <article data-index="1" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-database size-5 text-prime-neon"
              aria-hidden="true"
            >
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5V19A9 3 0 0 0 21 19V5" />
              <path d="M3 12A9 3 0 0 0 21 12" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Type of Information Collected
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            When accessing the Website, using any of its Services, or purchasing products from it, the Users are required to provide certain personal, non-personal and other information, as indicated below (such information and correspondences hereinafter collectively referred to as “Information”):
          </p>
          <ul className="max-w-2xl space-y-2 mt-4">
            {flex2Data.map((item, index) => (
              <Flex2 key={index} {...item} />
            ))}
          </ul>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base font-medium text-white mt-4"
          >
            Examples of interaction data include:
          </p>
          <MaxW2xl />
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base font-medium text-white mt-4"
          >
            Please note:
          </p>
          <ul className="max-w-2xl space-y-2 mt-4">
            {flex3Data.map((item, index) => (
              <Flex3 key={index} {...item} />
            ))}
          </ul>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We collect only the Information that We believe to be relevant and is required to provide effective Services that You voluntarily elect to provide Us. You may, at any instance, choose not to provide Us with the Information. However, in such a case We may not be able to offer You (partially or entirely, as the case may be) the Services provided by Us. Additionally, We collect Your Information in order to record, support and facilitate the provision of Services to You, including, via third parties whom You agree to engage with Us through the use of the Website, to assist You with insurance services, customer services, technical support issues, to follow up with You, to otherwise support Your relationship with Us and/or to prevent fraud and unlawful activities.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            In case You choose to decline to submit any Information, We may not be able to provide You access to the Website or certain aspects of the Website. We will not be liable and/or responsible for the denial of access to the Website to You on account of the inadequacy of Information provided by You.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            When You register with the Website, We may contact You from time to time about updates of Information to provide You such features that We believe may benefit/interest You.
          </p>
        </div>
      </article>
      <article data-index="2" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-settings2 lucide-settings-2 size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M14 17H5" />
              <path d="M19 7h-9" />
              <circle cx="17" cy="17" r="3" />
              <circle cx="7" cy="7" r="3" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Use of Information
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            The collected information may be utilized, stored, and processed by Us to deliver, personalize, measure, and enhance our products and Services and to establish and sustain a secure and trusted environment on the Website, including compliance with our legal obligations and adherence to our policies.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            You provide Us consent that we may process, share, or otherwise transfer your Personal Data with partners and other third parties for the purposes specified in this Privacy Policy, Terms and applicable laws including trusted third parties who assist Us in operating Our Website, conducting Our business, or servicing You. We may also release Your information when We believe release is appropriate to comply with the law, enforce Our Website policies, or protect Our or others’ rights, property, or safety. However, non-personally identifiable visitor information may be provided to other parties for marketing, advertising, or other uses.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We may process the Information You provide in the following manner:
          </p>
          <ul className="max-w-2xl space-y-2 mt-4">
            {flex4Data.map((item, index) => (
              <Flex4 key={index} {...item} />
            ))}
          </ul>
        </div>
      </article>
      <article data-index="3" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-share2 lucide-share-2 size-5 text-prime-neon"
              aria-hidden="true"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
              <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Sharing of Information
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            To ensure the efficient operation of the Website and delivery of Services through the Website, We may share your Personal Data and Information with partners, administrators, vendors, agents, service providers, or affiliates in accordance with applicable laws.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We may avail third-party services to carry out tasks on Our behalf, such as hosting, data analytics, and customer support. These service providers will only have access to Your information as required to fulfil their duties and are bound to uphold the confidentiality of the information.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We partner with organisations or authorities pertinent to the various sectors to offer enhanced services or enhance the Website's features. In these instances, your Personal Data may be shared with these entities solely for collaborative purposes.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            In cases of business disposition, such as mergers, sales or business acquisitions, we may transfer the collected information to the relevant third party.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            The Company declares that it will not engage in any unauthorized use of Your Personal Data.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Access to Your Personal Data is restricted to employees requiring it for job responsibilities.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Disclosure circumstances include sharing with affiliates for internal business, and with third parties for legal, regulatory, or judicial requirements. In situations like mergers, acquisitions, or collaborations with third-party service providers and marketing partners, we ensure their obligation to safeguard Your Personal Data and comply with confidentiality commitments. Transfer of Personal Data beyond India's border adheres to pertinent data protection laws.
          </p>
        </div>
      </article>
      <article data-index="4" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-archive size-5 text-prime-neon"
              aria-hidden="true"
            >
              <rect width="20" height="5" x="2" y="3" rx="1" />
              <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
              <path d="M10 12h4" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Data Retention
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            Your information will only be retained by Us for the length of time necessary to fulfil Our legal requirements or to fulfil Our obligations to You. When there are legal reasons to maintain the information, like an ongoing contractual relationship or accounting needs, or when there is a legal storage need, like bookkeeping regulations, we will be unable to delete Your information.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We retain Personal Data for as long as needed or permitted in light of the purpose(s) for which it was obtained and consistent with the applicable laws. The criteria for determining the duration for which We will keep Your Personal Data are as follows: (i) We will retain copies of Your Personal Data in a form that permits identification only for as long as it is necessary in connection with the purposes set out in this Privacy Policy, including for the length of time We have an ongoing relationship with You and provide the Website to You; (ii) if there is a legal obligation to which We are subject to (for example, certain laws require Us to keep records of Your transactions for a certain period of time before We can delete them); or (iii) keeping in view the legitimate interests of the Company (litigation or regulatory investigations).
          </p>
        </div>
      </article>
      <article data-index="5" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-shield-check size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path
                d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
               />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Data Security
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            We use reasonable security measures to protect Information from unauthorized access, maintain data accuracy and help ensure the appropriate use/disclosure of Information. We host the Website in a secure server environment that uses firewalls and other advanced technology to prevent interference or access from outside intruders.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We have implemented meticulous technical, organisational, and security protocols to avert the inadvertent loss, misuse, or unauthorized access, alteration, or disclosure of Your Personal Data. Furthermore, access to Your Personal Data is restricted to individuals such as employees, agents, contractors, legal counsels and selected third parties, only when essential for legitimate business purposes and on a need-to-know basis. These authorized entities will exclusively process Your Personal Data based on Our explicit instructions and are strictly bound by rules of confidentiality.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Additionally, We have established comprehensive procedures to address any suspected data security breaches. In situations where legal obligations dictate, We commit to promptly notify You and the relevant regulatory bodies of any suspected breaches.
          </p>
        </div>
      </article>
      <article data-index="6" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-user-check size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="m16 11 2 2 4-4" />
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Data Security Officer
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            The Company has appointed a Data Security Officer (“DSO”) who is responsible for overseeing the security of our Users' information. The DSO is tasked with implementing and maintaining robust security measures to protect against unauthorized access, disclosure, alteration, or destruction of User data. Additionally, the DSO is responsible for ensuring compliance with relevant privacy laws and regulations. The DSO works in collaboration with our internal teams and external security experts to continuously assess and improve our security practices, including encryption protocols, access controls, and incident response procedures. For inquiries or concerns regarding information security, please contact [•]. Our commitment to safeguarding the privacy and security of our Users' information is paramount, and the DSO plays a critical role in upholding this commitment.
          </p>
        </div>
      </article>
      <article data-index="7" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-external-link size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Links to Third-Party Websites and Advertising
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            The Website may include links to third-party applications/websites/Websites (“Third Party Portals”). Such third party portals or websites are governed by their respective privacy policies, which are beyond Our control. Once You leave our Website, the use of any information You provide is governed by the privacy policy of the operator of the Third Party Portal You are visiting. That policy may differ from Ours. If You can't find the privacy policy of any of these Third Party Portals, You should contact the relevant third party directly for more information.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            You consent to us to share any Personal Data or personally identifiable information with third-party websites/advertisers/ad servers.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We may use third-party service providers to display ads on Our behalf across the internet and sometimes on this Website. They may collect anonymous information about Your visits to Our Website. They may also use information about Your visits to this and other websites to target advertisements for goods and services.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            This anonymous Information is collected through the use of standard technology used by most major Websites or websites in the industry.
          </p>
        </div>
      </article>
      <article data-index="8" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-calendar-check size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
              <path d="m9 16 2 2 4-4" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Legal Age
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            To use the Website, individuals must have attained the age of 18 years. In the case of the User is an authorised representative of an organisation, the authorized representative accessing the Website must also have attained the age of 18 years. However, where local laws require that You must be older for the Company to be able to lawfully provide the services over the Website to You then that older age shall apply as the applicable minimum age.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Where You are under the age of 18 (eighteen) years or the age of majority in Your jurisdiction, You must use the Website under the supervision of Your parents or legal guardians, wherein the parents or legal guardians shall be responsible for the Website access.
          </p>
        </div>
      </article>
      <article data-index="9" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-cookie size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
              <path d="M8.5 8.5v.01" />
              <path d="M16 15.5v.01" />
              <path d="M12 12v.01" />
              <path d="M11 17v.01" />
              <path d="M7 14v.01" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Cookies
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            Cookies are small files containing a small amount of data, including an anonymous unique identifier, which are sent to your browser from a website and stored on your device's hard drive.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            We utilize cookies to collect information for various purposes, including analyzing Website, Services, User engagement, and measuring promotional effectiveness. Kindly note that certain features of the Website may only be accessible through the use of cookies.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            You have the option to instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, please note that if you choose to decline cookies, you may not be able to use some portions of Our Website, and certain features may not function as intended.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            By using Our Website and agreeing to this Privacy Policy, you consent to our use of cookies in accordance with the terms outlined herein.
          </p>
        </div>
      </article>
      <article data-index="10" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-scale size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M12 3v18" />
              <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
              <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
              <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
              <path d="M7 21h10" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Rights and Duties of the User
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            Users, having given consent, are entitled to request a comprehensive summary of their Personal Data from the Company. This includes details about the processing activities undertaken and information about entities with whom their data has been shared.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users possess the right to correct, complete, update, or erase their Personal Data unless its retention is necessary for the original purpose or for legal compliance. The Company commits to erasing Personal Data upon User request unless specific legal obligations dictate otherwise.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users have the right to access grievance redressal provided by the Company. However, Users are obligated to exhaust internal avenues for grievance resolution before approaching external bodies, such as the Data Protection Board of India or other legal proceedings before the courts, tribunals or any other authority.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            When processing of Personal Data is based on User consent, the User can withdraw that consent at any time. The process for withdrawing consent should be as easy as the initial consent-giving process.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users are obliged to comply with all applicable laws while interacting with the Company's services.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users must refrain from impersonating another person when providing their Personal Data for any specified purpose.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users are required to provide full and accurate information without suppressing any material details when submitting Personal Data for any documentation, unique identifiers, or proofs.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users are prohibited from registering false or frivolous grievances or complaints with the Company or the Data Protection Board of India or any other authority.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Users should furnish only information that is verifiably authentic while exercising the right to correction or erasure under the provisions of the applicable law.
          </p>
        </div>
      </article>
      <article data-index="11" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-user-x size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="17" x2="22" y1="8" y2="13" />
              <line x1="22" x2="17" y1="8" y2="13" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Termination or Inactivation of Account
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            You may terminate your use of the Website at any time by unsubscribing the newsletter or by deleting the account if created during the purchase of any Service.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Provided, the Company may continue to maintain transaction records for record-keeping purposes and/or regulatory reasons. Deletion of the account or termination does not terminate your obligations undertaken prior to deletion or termination of the account. The Company may continue to retain a record of your activities or transactions made on the Website for regulatory and archival purposes.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            The Company reserves the right to terminate or suspend Your access to the Website at any time and for any reason with one month’s prior notice.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            There might be scenarios where We may not be able to execute account deletion, such as if there exists an outstanding payment, dispute, transactions suspected to be fraudulent, or unresolved claims attached to Your account. Notwithstanding, upon resolution of the obstruction preventing deletion, the relevant information is promptly deleted and cannot be retrieved thereafter. We may continue to retain certain information if deemed necessary for regulatory compliance, legitimate business interests like fraud prevention, enhancing user safety and security or fulfilling our legal and contractual obligations.
          </p>
        </div>
      </article>
      <article data-index="12" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-bell size-5 text-prime-neon"
              aria-hidden="true"
            >
              <path d="M10.268 21a2 2 0 0 0 3.464 0" />
              <path
                d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
               />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Notice
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            Other than as consented hereof, every request made to the User for consent with regard to the processing of the Personal Data shall be accompanied or preceded by a notice given by the Company to the User, informing the User of the Personal Data and the purpose for which the Personal Data is proposed to be processed. Further, the notice shall include the right to withdraw and the right to seek grievance redressal by the User.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            The notice shall also include the manner in which the User may make a complaint to the Data Protection Board as may be prescribed under the provisions of law time being in force.
          </p>
        </div>
      </article>
      <article data-index="13" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-lock size-5 text-prime-neon"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Confidentiality and Security
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            Safeguarding the security and confidentiality of Your Personal Data holds paramount importance for the Company, and substantial resources have been invested to ensure the protection and confidentiality of Your personal data. In engaging external service providers as processors, adherence to the Company's standards is mandated. Irrespective of the location of the transfer or storage of Your Personal Data, We undertake all reasonable measures to ensure the secure preservation of Personal Data.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Notwithstanding any other provisions contained hereunder, User acknowledges that the obligations related to confidentiality shall not pertain to any information which:
          </p>
          <ul className="max-w-2xl space-y-2 mt-4">
            {flex5Data.map((item, index) => (
              <Flex5 key={index} {...item} />
            ))}
          </ul>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            Our commitment extends to comply with the stipulations of the Information Technology Act, 2000 and Digital Personal Data Protection Act, 2023, and the associated rules or any other laws for the time being in force, assuring the protection and preservation of Your privacy. By accepting the terms of this Privacy Policy, You expressly acknowledge that the standards and practices implemented by Us are reasonable and adequate for the protection of Your Personal Data.
          </p>
        </div>
      </article>
      <article data-index="14" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-at-sign size-5 text-prime-neon"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Social Media
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            The Company may manage channels, pages, and accounts on various social media platforms to inform, assist, and engage with customers. The Company actively observes and archives comments and posts on these channels pertaining to its operations, aiming to enhance the quality of its products and services.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            The Company is not responsible for any information posted by any person other than the Company on the Websites or any social media platform. The Company is only responsible for its own use of the Personal Data received through such Websites.
          </p>
        </div>
      </article>
      <article data-index="15" className="transition-all duration-700 ease-out translate-y-8 opacity-0">
        <div className="flex items-start gap-3 sm:gap-4">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-prime-neon-soft sm:size-10"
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
              className="lucide lucide-info size-5 text-prime-neon"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </span>
          <h2
            className="font-prime-display font-semibold text-xl sm:text-2xl lg:text-4xl leading-snug min-w-0 text-prime-neon"
          >
            Disclaimer
          </h2>
        </div>
        <div className="mt-4 sm:mt-5 lg:pl-[3.5rem]">
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 "
          >
            The Company does not store any account-related information or any credit/debit card details. Our Website may utilize third-party payment gateways to facilitate secure transactions. When you make a purchase or payment through our Website, you may be required to provide payment details such as UPI/credit/debit card information. Please note that we do not store any payment information on our servers. Your payment details are processed securely by our third-party payment service providers, and their use of your personal information is governed by their respective privacy policies. We recommend you to review the privacy policies of these third-party providers to understand how Your information is handled during the payment process.
          </p>
          <p
            className="font-prime-heading text-sm sm:text-base lg:text-xl leading-relaxed max-w-2xl !text-base leading-relaxed text-white/70 mt-4"
          >
            In case any Personal Data is shared by You with the Company, which is not requested by the Company during registration, (whether mandatorily or optionally), the Company will not be liable for any information security breach or disclosure in relation to such information.
          </p>
        </div>
      </article>
    </div>
  );
}
