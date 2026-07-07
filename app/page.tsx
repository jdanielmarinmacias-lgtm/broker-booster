'use client';
import { useEffect, useState } from 'react';

export default function Page() {
  const [html, setHtml] = useState<string>('');

  useEffect(() => {
    // Carga el portal original desde public
    fetch('/portal-original.html')
      .then(r => r.text())
      .then(setHtml);
  }, []);

  return (
    <div className="w-full h-screen">
      {html ? (
        <iframe
          srcDoc={html}
          className="w-full h-full border-0"
          title="Portal Broker Booster"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
        />
      ) : (
        <div className="flex items-center justify-center h-full">
          <div className="text-slate-600">Cargando portal...</div>
        </div>
      )}
    </div>
  );
}
