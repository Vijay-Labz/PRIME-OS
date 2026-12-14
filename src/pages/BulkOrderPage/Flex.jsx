const flex2Data = [
  {"alt1": "Mohan Babu University logo", "src1": "/site-assets/585d48b7d1bc4d2abcd4.webp"},
  {"alt1": "Riverside logo", "src1": "/site-assets/5b37eeb658ae3c3da6ae.webp"},
  {"alt1": "Pratham InfoTech Foundation logo", "src1": "/site-assets/5a2f10e1e9426fee2557.webp"},
  {"alt1": "RoboKorda logo", "src1": "/site-assets/2277d2bb20ae28bdbc1d.webp"},
  {"alt1": "Navodaya Vidyalaya Samiti emblem", "src1": "/site-assets/f03aa3a2c045e9f19f1c.webp"},
  {"alt1": "Government Higher Secondary School Sonhat emblem", "src1": "/site-assets/1adf725faa34be3c3fd0.webp"},
  {"alt1": "Teach For India logo", "src1": "/site-assets/763998e4fe7042df187b.webp"},
  {"alt1": "Mohan Babu University logo", "src1": "/site-assets/585d48b7d1bc4d2abcd4.webp"},
  {"alt1": "Riverside logo", "src1": "/site-assets/5b37eeb658ae3c3da6ae.webp"},
  {"alt1": "Pratham InfoTech Foundation logo", "src1": "/site-assets/5a2f10e1e9426fee2557.webp"},
  {"alt1": "RoboKorda logo", "src1": "/site-assets/2277d2bb20ae28bdbc1d.webp"},
  {"alt1": "Navodaya Vidyalaya Samiti emblem", "src1": "/site-assets/f03aa3a2c045e9f19f1c.webp"},
  {"alt1": "Government Higher Secondary School Sonhat emblem", "src1": "/site-assets/1adf725faa34be3c3fd0.webp"},
  {"alt1": "Teach For India logo", "src1": "/site-assets/763998e4fe7042df187b.webp"},
  {"alt1": "Mohan Babu University logo", "src1": "/site-assets/585d48b7d1bc4d2abcd4.webp"},
  {"alt1": "Riverside logo", "src1": "/site-assets/5b37eeb658ae3c3da6ae.webp"},
  {"alt1": "Pratham InfoTech Foundation logo", "src1": "/site-assets/5a2f10e1e9426fee2557.webp"},
  {"alt1": "RoboKorda logo", "src1": "/site-assets/2277d2bb20ae28bdbc1d.webp"},
  {"alt1": "Navodaya Vidyalaya Samiti emblem", "src1": "/site-assets/f03aa3a2c045e9f19f1c.webp"},
  {"alt1": "Government Higher Secondary School Sonhat emblem", "src1": "/site-assets/1adf725faa34be3c3fd0.webp"},
  {"alt1": "Teach For India logo", "src1": "/site-assets/763998e4fe7042df187b.webp"},
  {"alt1": "Mohan Babu University logo", "src1": "/site-assets/585d48b7d1bc4d2abcd4.webp"},
  {"alt1": "Riverside logo", "src1": "/site-assets/5b37eeb658ae3c3da6ae.webp"},
  {"alt1": "Pratham InfoTech Foundation logo", "src1": "/site-assets/5a2f10e1e9426fee2557.webp"},
  {"alt1": "RoboKorda logo", "src1": "/site-assets/2277d2bb20ae28bdbc1d.webp"},
  {"alt1": "Navodaya Vidyalaya Samiti emblem", "src1": "/site-assets/f03aa3a2c045e9f19f1c.webp"},
  {"alt1": "Government Higher Secondary School Sonhat emblem", "src1": "/site-assets/1adf725faa34be3c3fd0.webp"},
  {"alt1": "Teach For India logo", "src1": "/site-assets/763998e4fe7042df187b.webp"},
];

function Flex2({ alt1, src1 }) {
  return (
    <div className="flex items-center gap-12 shrink-0 pr-12">
      <span className="flex items-center justify-center w-44 lg:w-56 shrink-0">
        <img
          alt={alt1}
          width="200"
          height="80"
          decoding="async"
          data-nimg="1"
          className="h-12 lg:h-16 w-auto max-w-full object-contain"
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

export default function Flex() {
  return (
    <div className="flex w-max animate-prime-marquee">
      {flex2Data.map((item, index) => (
        <Flex2 key={index} {...item} />
      ))}
    </div>
  );
}
