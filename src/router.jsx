// Minimal history router plus the per-page frame that applies the original styles.
import { Children, useCallback, useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";

const current = () => {
  if (typeof window === "undefined") return globalThis.__BRAHM_ROUTE__ || "/";
  const { pathname, search, hash } = window.location;
  return pathname + search + (hash.startsWith("#/") || hash.startsWith("#!") ? hash : "");
};

export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const update = () => setRoute(current());
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return route;
}

export function Link({ href, onClick, target, children, ...rest }) {
  const follow = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || target === "_blank" ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo(0, 0);
  };
  return <a href={href} target={target} onClick={follow} {...rest}>{children}</a>;
}

export const preventSubmit = (event) => event.preventDefault();

// Rebuilds an open shadow root: the first child is its content, the rest stay in the light DOM.
export const ShadowTree = ({ children }) => children;

export function ShadowHost({ as: Tag, shadowCss, children, ...rest }) {
  const [root, setRoot] = useState(null);
  const attach = useCallback((host) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  const [tree, ...light] = Children.toArray(children);
  return (
    <Tag ref={attach} {...rest}>
      {light}
      {root && createPortal(<>{shadowCss ? <style>{shadowCss}</style> : null}{tree}</>, root)}
    </Tag>
  );
}

function applyAttributes(node, attributes) {
  const previous = Object.keys(attributes).map((name) => [name, node.getAttribute(name)]);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return () => {
    for (const [name, value] of previous) {
      if (value === null) node.removeAttribute(name);
      else node.setAttribute(name, value);
    }
  };
}

export function PageFrame({ meta, children }) {
  const server = typeof window === "undefined";
  const [ready, setReady] = useState(server);
  if (server) {
    // Studio's canvas renderer: expose the page's stylesheet hrefs so they are inlined, and render immediately.
    (globalThis.__brahm_css_hrefs ||= []).push(...meta.styles.map((s) => s.href));
    return children;
  }

  useLayoutEffect(() => {
    const restoreHtml = applyAttributes(document.documentElement, meta.html);
    const restoreBody = applyAttributes(document.body, meta.body);
    if (meta.title) document.title = meta.title;
    let cancelled = false;
    const links = meta.styles.map(({ href, media }) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      if (media) link.media = media;
      return link;
    });
    const loaded = links.map((link) => new Promise((resolve) => {
      link.onload = link.onerror = resolve;
      document.head.append(link);
    }));
    Promise.all(loaded).then(() => { if (!cancelled) setReady(true); });
    return () => {
      cancelled = true;
      links.forEach((link) => link.remove());
      restoreBody();
      restoreHtml();
    };
  }, [meta]);

  useEffect(() => {
    if (ready && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
    if (ready) document.documentElement.dataset.brahmReady = "true";
    return () => { delete document.documentElement.dataset.brahmReady; };
  }, [ready]);

  return ready ? children : null;
}
