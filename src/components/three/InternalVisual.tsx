
'use client';

import {
  Component,
  useEffect,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';

import dynamic from 'next/dynamic';

/* -------------------------------------------------------------------------- */
/* Fallback                                                                   */
/* -------------------------------------------------------------------------- */

function VisualFallback() {
  return (
    <div
      className="visual-fallback"
      role="img"
      aria-label="VYRON graphic"
    >
      VYRON
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene Error Boundary                                                       */
/* -------------------------------------------------------------------------- */

type SceneErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type SceneErrorBoundaryState = {
  hasError: boolean;
};

class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  state: SceneErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(
      '[VYRON] 3D scene failed:',
      error,
      info.componentStack,
    );
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

/* -------------------------------------------------------------------------- */
/* Dynamic Scene Import                                                       */
/* -------------------------------------------------------------------------- */

const DynamicScene3D = dynamic(
  () => import('./Scene3D'),
  {
    ssr: false,
    loading: () => <VisualFallback />,
  },
);

/* -------------------------------------------------------------------------- */
/* Internal Visual Component                                                  */
/* -------------------------------------------------------------------------- */

export function InternalVisual({
  label,
}: {
  label: string;
}) {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setMobile(window.innerWidth < 800);
    };

    checkViewport();

    window.addEventListener(
      'resize',
      checkViewport,
      { passive: true },
    );

    return () => {
      window.removeEventListener('resize', checkViewport);
    };
  }, []);

  return (
    <div
      className="internal-visual"
      aria-label={label}
      role="img"
    >
      <SceneErrorBoundary fallback={<VisualFallback />}>
        <DynamicScene3D mobile={mobile} />
      </SceneErrorBoundary>
    </div>
  );
}
