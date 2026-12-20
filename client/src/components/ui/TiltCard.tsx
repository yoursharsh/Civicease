import { useCallback, useRef, useState, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';

interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxTilt?: number;
  disabled?: boolean;
  surfaceClassName?: string;
}

export function TiltCard({
  children,
  maxTilt = 4.5,
  disabled = false,
  className = '',
  surfaceClassName = '',
  ...rest
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>('rotateX(0deg) rotateY(0deg)');

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (disabled || e.pointerType !== 'mouse') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);
      setTransform(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
    },
    [disabled, maxTilt],
  );

  const handlePointerLeave = useCallback(() => {
    setTransform('rotateX(0deg) rotateY(0deg)');
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-stage ${className}`}
      {...rest}
    >
      <div
        className={`tilt-surface ${surfaceClassName}`}
        style={disabled ? undefined : { transform }}
      >
        {children}
      </div>
    </div>
  );
}
