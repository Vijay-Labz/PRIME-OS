import { Suspense } from "react";
import { home } from "./home.js";
import { Link, useRoute } from "./router.jsx";
import { routes } from "./routes.js";

const decoded = (value) => {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
};
const byDecodedRoute = new Map(Object.entries(routes).map(([key, page]) => [decoded(key), page]));
const find = (route) => byDecodedRoute.get(decoded(route));

export default function App() {
  const route = useRoute();
  const path = route.split(/[?#]/)[0];
  const Page = find(route) ?? find(path) ?? (route === "/" ? find(home) : null);
  if (!Page) {
    return (
      <main style={{ padding: 24 }}>
        <h1>Page not captured</h1>
        <p>{route}</p>
        <Link href={home}>Back to the first page</Link>
      </main>
    );
  }
  return (
    <Suspense fallback={null}>
      <Page key={route} />
    </Suspense>
  );
}
