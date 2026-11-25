'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const DynamicScene3D = dynamic(() => import('./Scene3D'), {
  ssr: false,
  loading: () => <div className="visual-fallback">VYRON</div>,
});

export function InternalVisual({ label }: { label: string }) {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 800);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="internal-visual" aria-label={label}>
      <DynamicScene3D mobile={mobile} />
    </div>
  );
}
