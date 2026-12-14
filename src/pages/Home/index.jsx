import { Link, PageFrame } from "../../router.jsx";
import FixedHeader from "../../components/FixedHeader.jsx";
import Main from "./Main.jsx";
import RelativeFooter from "../../components/RelativeFooter.jsx";

const meta = {
  "title": "Primebook - India's First AI-Powered Android Laptop Brand",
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
    },
    {
      "href": "/css/d7501273c6df451c.css",
      "media": ""
    },
    {
      "href": "/css/01ba4719c80b6fe9.css",
      "media": ""
    }
  ]
};

export default function Home() {
  return (
    <PageFrame meta={meta}>
      <div hidden />
      <FixedHeader />
      <Main />
      <RelativeFooter />
    </PageFrame>
  );
}
