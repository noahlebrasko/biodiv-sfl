import { useEffect, useRef, useState } from 'react';

export default function LegacyPageFrame({ src, title }) {
  const iframeRef = useRef(null);
  const isMap = src.includes('01_Carte');
  const [height, setHeight] = useState('calc(100dvh - 60px)');

  const updateFrameHeight = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    if (isMap) {
      const top = Math.max(0, iframe.getBoundingClientRect().top);
      const avail = Math.max(460, Math.round(window.innerHeight - top));
      setHeight(`${avail}px`);
      try {
        iframe.contentWindow?.dispatchEvent(new Event('resize'));
      } catch {
        // Ignore cross-origin restrictions if any
      }
      return;
    }

    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;
      const h = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight, 640);
      setHeight(`${h + 24}px`);
    } catch {
      // Ignore cross-origin restrictions if any
    }
  };

  useEffect(() => {
    window.addEventListener('resize', updateFrameHeight);
    return () => window.removeEventListener('resize', updateFrameHeight);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMap]);

  const handleLoad = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;
      const style = doc.createElement('style');
      style.textContent = '.site-nav, .site-foot { display: none !important; }';
      doc.head.appendChild(style);
    } catch {
      // Ignore cross-origin restrictions if any
    }
    updateFrameHeight();
  };

  return (
    <iframe
      ref={iframeRef}
      src={src}
      title={title}
      className="legacy-frame"
      style={{ height }}
      onLoad={handleLoad}
    />
  );
}
