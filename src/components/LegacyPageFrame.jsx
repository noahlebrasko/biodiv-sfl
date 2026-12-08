import { useRef, useState } from 'react';

export default function LegacyPageFrame({ src, title }) {
  const iframeRef = useRef(null);
  const [height, setHeight] = useState('calc(100vh - 60px)');

  const handleLoad = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;
      const style = doc.createElement('style');
      style.textContent = '.site-nav, .site-foot { display: none !important; }';
      doc.head.appendChild(style);
      const h = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight, 700);
      setHeight(`${h + 24}px`);
    } catch {
      // Ignore cross-origin restrictions if any
    }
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
