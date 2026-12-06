import React, { useEffect, useRef, useState } from 'react';
import { MessagesSquare, FileCheck, Tags, ChartNoAxesCombined } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProcessStep } from '../types';

interface ProcessSectionProps {
  steps: ProcessStep[];
}

interface ProgressLayout {
  markerPositions: number[];
  markerDistances: number[];
  totalLength: number;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ steps }) => {
  const { t } = useTranslation();
  const gridRef = useRef<HTMLDivElement>(null);
  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const trackPathRef = useRef<SVGPathElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const markerRefs = useRef<Array<SVGCircleElement | null>>([]);
  const progressLayoutRef = useRef<ProgressLayout | null>(null);
  const revealedStepsRef = useRef(new Set<number>());
  const [revealedSteps, setRevealedSteps] = useState<Set<number>>(() => new Set());
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const grid = gridRef.current;
    const svg = svgRef.current;
    const trackPath = trackPathRef.current;
    const progressPath = progressPathRef.current;
    if (!grid || !svg || !trackPath || !progressPath) {
      return;
    }

    let animationFrame: number | null = null;

    const updateProgress = () => {
      animationFrame = null;
      const layout = progressLayoutRef.current;
      if (!layout || layout.totalLength === 0) {
        return;
      }

      const triggerPosition = window.scrollY + window.innerHeight * 0.68;
      let reachedMarker = -1;

      for (let index = 0; index < layout.markerPositions.length; index += 1) {
        if (layout.markerPositions[index] <= triggerPosition) {
          reachedMarker = index;
        } else {
          break;
        }
      }

      let filledLength = 0;
      if (reachedMarker >= 0) {
        const nextMarker = reachedMarker + 1;
        if (nextMarker < layout.markerPositions.length) {
          const currentPosition = layout.markerPositions[reachedMarker];
          const nextPosition = layout.markerPositions[nextMarker];
          const positionRange = nextPosition - currentPosition;
          const progress = positionRange > 0
            ? Math.min(1, Math.max(0, (triggerPosition - currentPosition) / positionRange))
            : 0;
          filledLength =
            layout.markerDistances[reachedMarker] +
            (layout.markerDistances[nextMarker] - layout.markerDistances[reachedMarker]) * progress;
        } else {
          filledLength = layout.totalLength;
        }
      }

      progressPath.style.strokeDashoffset = `${layout.totalLength - filledLength}`;
      markerRefs.current.forEach((marker, index) => {
        marker?.setAttribute('fill', index <= reachedMarker ? '#8FA98B' : '#E7EFE6');
      });

      let didRevealNewStep = false;
      for (let index = 0; index <= reachedMarker; index += 1) {
        if (!revealedStepsRef.current.has(index)) {
          revealedStepsRef.current.add(index);
          didRevealNewStep = true;
        }
      }
      if (didRevealNewStep) {
        setRevealedSteps(new Set(revealedStepsRef.current));
      }
    };

    const scheduleProgressUpdate = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateProgress);
      }
    };

    const measureProgressPath = () => {
      const wrappers = wrapperRefs.current.slice(0, steps.length);
      if (wrappers.length !== steps.length || wrappers.some((wrapper) => wrapper === null)) {
        return;
      }

      const gridRect = grid.getBoundingClientRect();
      const cardRects = wrappers.map((wrapper) => ({
        left: gridRect.left + wrapper!.offsetLeft,
        top: gridRect.top + wrapper!.offsetTop,
        width: wrapper!.offsetWidth,
      }));
      const columnCount = window
        .getComputedStyle(grid)
        .gridTemplateColumns.trim()
        .split(/\s+/).length;
      const svgTopOffset = 20;
      const isMobileColumn = columnCount === 1;
      const svgWidth = gridRect.width + (columnCount === 2 ? 12 : 0);
      const svgHeight = gridRect.height + svgTopOffset;
      const markerPoints = cardRects.map((rect) => ({
        x: isMobileColumn ? rect.left - gridRect.left - 12 : rect.left - gridRect.left + rect.width / 2,
        y: rect.top - gridRect.top + svgTopOffset + (isMobileColumn ? 34 : -14),
      }));

      let pathData = `M ${markerPoints[0].x} ${markerPoints[0].y}`;
      let totalLength = 0;
      const markerDistances = [0];
      let previousPoint = markerPoints[0];

      const appendPoint = (point: { x: number; y: number }) => {
        pathData += ` L ${point.x} ${point.y}`;
        totalLength += Math.hypot(point.x - previousPoint.x, point.y - previousPoint.y);
        previousPoint = point;
      };

      for (let index = 1; index < markerPoints.length; index += 1) {
        const previousRow = Math.floor((index - 1) / columnCount);
        const currentRow = Math.floor(index / columnCount);
        if (columnCount === 2 && previousRow !== currentRow) {
          const outerTrackX = gridRect.width + 8;
          appendPoint({ x: outerTrackX, y: previousPoint.y });
          appendPoint({ x: outerTrackX, y: markerPoints[index].y });
        }
        appendPoint(markerPoints[index]);
        markerDistances.push(totalLength);
      }

      svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
      svg.style.width = `${svgWidth}px`;
      svg.style.height = `${svgHeight}px`;
      trackPath.setAttribute('d', pathData);
      progressPath.setAttribute('d', pathData);
      progressPath.style.strokeDasharray = `${totalLength}`;

      progressLayoutRef.current = {
        markerPositions: cardRects.map(
          (rect) =>
            rect.top +
            window.scrollY +
            (isMobileColumn ? 34 : -14),
        ),
        markerDistances,
        totalLength,
      };
      markerPoints.forEach((point, index) => {
        markerRefs.current[index]?.setAttribute('cx', `${point.x}`);
        markerRefs.current[index]?.setAttribute('cy', `${point.y}`);
      });
      updateProgress();
    };

    const resizeObserver = new ResizeObserver(measureProgressPath);
    resizeObserver.observe(grid);
    wrapperRefs.current.forEach((wrapper) => {
      if (wrapper) {
        resizeObserver.observe(wrapper);
      }
    });

    window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
    window.addEventListener('resize', measureProgressPath, { passive: true });
    measureProgressPath();

    return () => {
      window.removeEventListener('scroll', scheduleProgressUpdate);
      window.removeEventListener('resize', measureProgressPath);
      resizeObserver.disconnect();
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [steps.length]);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  const getStepIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <MessagesSquare className="w-5 h-5 text-[#8FA98B]" />;
      case 1:
        return <FileCheck className="w-5 h-5 text-[#8FA98B]" />;
      case 2:
        return <Tags className="w-5 h-5 text-[#8FA98B]" />;
      case 3:
      default:
        return <ChartNoAxesCombined className="w-5 h-5 text-[#8FA98B]" />;
    }
  };

  return (
    <section id="process" className="py-16 md:py-24 bg-white border-t border-[#E7EFE6]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7EFE6] text-xs font-semibold text-[#40563E] mb-3">
            <span>{t('process.eyebrow')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight">
            {t('process.heading')}
          </h2>
          <p className="text-base text-[#5B5B5B] mt-2">
            {t('process.description')}
          </p>
        </div>

        {/* Steps Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <svg
            ref={svgRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 -left-12 overflow-visible"
            preserveAspectRatio="none"
          >
            <path
              ref={trackPathRef}
              fill="none"
              stroke="#E7EFE6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <path
              ref={progressPathRef}
              fill="none"
              stroke="#8FA98B"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="5"
            />
            {steps.map((step, index) => (
              <circle
                key={step.stepNumber}
                ref={(marker) => {
                  markerRefs.current[index] = marker;
                }}
                r="10"
                fill="#E7EFE6"
                stroke="white"
                strokeWidth="3"
              />
            ))}
          </svg>
          {steps.map((step, idx) => (
            <div
              key={step.stepNumber}
              ref={(wrapper) => {
                wrapperRefs.current[idx] = wrapper;
              }}
              className="h-full min-h-[30rem] transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none max-[767px]:box-border max-[767px]:min-w-0 max-[767px]:w-[86vw] max-[767px]:max-w-[320px] max-[767px]:justify-self-end max-[767px]:-translate-x-[18px]"
              style={
                !reducedMotion && !revealedSteps.has(idx)
                  ? { opacity: 0, transform: 'translateY(20px)' }
                  : undefined
              }
            >
              <div
                id={`process-step-${idx}`}
                className="relative flex h-full min-h-[30rem] w-full flex-col rounded-2xl border border-neutral-200/80 bg-[#F7F9F7] p-6 shadow-sm transition-all duration-300 hover:border-[#8FA98B]/50 hover:shadow-md sm:p-7"
              >
                <div className="flex flex-col">
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#8FA98B]">
                      {t('process.stepLabel', { number: idx + 1 })}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200/80 flex items-center justify-center shadow-2xs">
                      {getStepIcon(idx)}
                    </div>
                  </div>

                  <h3 className="mb-3 text-xl font-bold leading-snug tracking-tight text-[#1E1E1E]">
                    {t(`process.steps.${idx}.title`)}
                  </h3>

                  <div className="mb-4 text-[11px] font-semibold uppercase leading-5 tracking-[0.12em] text-[#8FA98B]">
                    {t(`process.steps.${idx}.subtitle`)}
                  </div>

                  <p className="text-sm leading-7 text-[#5B5B5B]">
                    {t(`process.steps.${idx}.description`)}
                  </p>
                </div>

                <div className="mt-auto border-t border-neutral-200/60 pt-5">
                  <span className="block rounded-lg bg-[#E7EFE6] px-3 py-3 text-xs font-medium leading-relaxed text-[#40563E]">
                    {t(`process.steps.${idx}.deliverable`)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
