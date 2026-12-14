const flexData = [
  {"alt1": "Startup Ka Mahakumbh 5.0 award badge", "src1": "/site-assets/5139e80d0bf3848b68b6.webp"},
  {"alt1": "DeviceNext Tech Awards 2025", "src1": "/site-assets/6801e25304e0a28715b3.webp"},
  {"alt1": "The Great Indian Entrepreneurship, Business and Startup Awards", "src1": "/site-assets/6c3fd76f62769840d6c6.webp"},
  {"alt1": "Amazon Seller Rewards 2025", "src1": "/site-assets/ef827ac6809d0427bb6e.webp"},
  {"alt1": "Startup Ka Mahakumbh 5.0 award badge", "src1": "/site-assets/5139e80d0bf3848b68b6.webp"},
  {"alt1": "DeviceNext Tech Awards 2025", "src1": "/site-assets/6801e25304e0a28715b3.webp"},
  {"alt1": "The Great Indian Entrepreneurship, Business and Startup Awards", "src1": "/site-assets/6c3fd76f62769840d6c6.webp"},
  {"alt1": "Amazon Seller Rewards 2025", "src1": "/site-assets/ef827ac6809d0427bb6e.webp"},
  {"alt1": "Startup Ka Mahakumbh 5.0 award badge", "src1": "/site-assets/5139e80d0bf3848b68b6.webp"},
  {"alt1": "DeviceNext Tech Awards 2025", "src1": "/site-assets/6801e25304e0a28715b3.webp"},
  {"alt1": "The Great Indian Entrepreneurship, Business and Startup Awards", "src1": "/site-assets/6c3fd76f62769840d6c6.webp"},
  {"alt1": "Amazon Seller Rewards 2025", "src1": "/site-assets/ef827ac6809d0427bb6e.webp"},
  {"alt1": "Startup Ka Mahakumbh 5.0 award badge", "src1": "/site-assets/5139e80d0bf3848b68b6.webp"},
  {"alt1": "DeviceNext Tech Awards 2025", "src1": "/site-assets/6801e25304e0a28715b3.webp"},
  {"alt1": "The Great Indian Entrepreneurship, Business and Startup Awards", "src1": "/site-assets/6c3fd76f62769840d6c6.webp"},
  {"alt1": "Amazon Seller Rewards 2025", "src1": "/site-assets/ef827ac6809d0427bb6e.webp"},
  {"alt1": "Startup Ka Mahakumbh 5.0 award badge", "src1": "/site-assets/5139e80d0bf3848b68b6.webp"},
  {"alt1": "DeviceNext Tech Awards 2025", "src1": "/site-assets/6801e25304e0a28715b3.webp"},
  {"alt1": "The Great Indian Entrepreneurship, Business and Startup Awards", "src1": "/site-assets/6c3fd76f62769840d6c6.webp"},
  {"alt1": "Amazon Seller Rewards 2025", "src1": "/site-assets/ef827ac6809d0427bb6e.webp"},
  {"alt1": "Startup Ka Mahakumbh 5.0 award badge", "src1": "/site-assets/5139e80d0bf3848b68b6.webp"},
  {"alt1": "DeviceNext Tech Awards 2025", "src1": "/site-assets/6801e25304e0a28715b3.webp"},
  {"alt1": "The Great Indian Entrepreneurship, Business and Startup Awards", "src1": "/site-assets/6c3fd76f62769840d6c6.webp"},
  {"alt1": "Amazon Seller Rewards 2025", "src1": "/site-assets/ef827ac6809d0427bb6e.webp"},
];

function Flex({ alt1, src1 }) {
  return (
    <div className="flex items-center gap-12 shrink-0 pr-12">
      <span className="flex items-center justify-center w-44 lg:w-56 shrink-0">
        <img
          alt={alt1}
          width="200"
          height="80"
          decoding="async"
          data-nimg="1"
          className="h-12 lg:h-16 w-auto object-contain"
          style={{"color": "transparent"}}
          src={src1}
         />
      </span>
      <img
        alt="Sparkle separator"
        width="24"
        height="24"
        decoding="async"
        data-nimg="1"
        className="h-6 w-6 shrink-0"
        style={{"color": "transparent"}}
        src="/site-assets/1e6d1dcd064621e2b69e.webp"
       />
    </div>
  );
}

export default function Flex2() {
  return (
    <div className="flex w-max animate-prime-marquee">
      {flexData.map((item, index) => (
        <Flex key={index} {...item} />
      ))}
    </div>
  );
}
