// OverlayScroll: a scroll area whose scrollbar floats over the content instead of taking room (user 2026-10-21: as in
// the reference app; the content must not move in when the bar shows). The browser's own bar is hidden; a thin
// rounded thumb is drawn 4px inside the area's right edge. It shows while the pointer is over the area, while it
// scrolls (fading out shortly after) or while the keyboard focus is in it, and it can be dragged. Wheel, touch and
// keyboard scrolling stay the browser's own.
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { theme } from '@fabi/ui';

export interface OverlayScrollProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  children: React.ReactNode;
  /** Thumb colours for a dark area (the side menu on the dark frame) */
  dark?: { thumb: string; thumbHover: string };
  /** A soft fade at the bottom edge in this colour (the area's background): content runs out under it instead of
   *  being cut by a hard line (user 2026-10-21, as the reference). Shown while there is more below; it fades away at
   *  the end of the content, so the last row is never dimmed. Never takes clicks. */
  fadeBottom?: string;
  /** Attributes / style of the inner element that scrolls (e.g. the app's scroll marker) */
  scrollProps?: React.HTMLAttributes<HTMLDivElement> & Record<string, unknown>;
}

const OverlayScroll: React.FC<OverlayScrollProps> = ({ children, dark, fadeBottom, scrollProps, style, ...rest }) => {
  const { token } = theme.useToken();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ top: 0, height: 0 });
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [drag, setDrag] = useState<{ y: number; top: number } | null>(null);
  const [thumbHover, setThumbHover] = useState(false);
  const [atEnd, setAtEnd] = useState(true);
  const inset = token.marginXXS; // 4px from the edge, top and bottom too
  const width = token.marginXS - 2; // 6px

  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const track = el.clientHeight - inset * 2;
    setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 1);
    if (el.scrollHeight <= el.clientHeight + 1) return setThumb({ top: 0, height: 0 });
    const height = Math.max(token.controlHeight, (el.clientHeight / el.scrollHeight) * track);
    const top = inset + (el.scrollTop / (el.scrollHeight - el.clientHeight)) * (track - height);
    setThumb({ top, height });
  }, [inset, token.controlHeight]);

  useLayoutEffect(() => {
    measure();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [measure]);

  // scrolling shows the thumb, which fades out 800ms after the last scroll
  useEffect(() => {
    if (!scrolling) return;
    const t = setTimeout(() => setScrolling(false), 800);
    return () => clearTimeout(t);
  }, [scrolling, thumb.top]);

  // dragging the thumb scrolls the area in proportion
  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => {
      const el = scrollRef.current;
      if (!el) return;
      const track = el.clientHeight - inset * 2 - thumb.height;
      const ratio = (e.clientY - drag.y) / track;
      el.scrollTop = drag.top + ratio * (el.scrollHeight - el.clientHeight);
    };
    const up = () => setDrag(null);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [drag, inset, thumb.height]);

  const visible = thumb.height > 0 && (hover || focus || scrolling || !!drag);
  const colour = thumbHover || drag ? dark?.thumbHover ?? token.colorTextQuaternary : dark?.thumb ?? token.colorBorder;

  return (
    <div
      {...rest}
      style={{ position: 'relative', minHeight: 0, ...style }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => setFocus(e.target.matches(':focus-visible'))}
      onBlur={() => setFocus(false)}
    >
      <div
        {...scrollProps}
        ref={scrollRef}
        className={['fabi-overlay-scroll', scrollProps?.className].filter(Boolean).join(' ')}
        onScroll={(e) => {
          measure();
          setScrolling(true);
          scrollProps?.onScroll?.(e);
        }}
        style={{ height: '100%', overflowX: 'hidden', overflowY: 'auto', scrollbarWidth: 'none', ...scrollProps?.style }}
      >
        {children}
      </div>
      {fadeBottom && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            insetInline: 0,
            bottom: 0,
            height: token.marginXL,
            background: `linear-gradient(to bottom, transparent, ${fadeBottom})`,
            opacity: atEnd ? 0 : 1,
            transition: `opacity ${token.motionDurationMid}`,
            pointerEvents: 'none',
          }}
        />
      )}
      <div
        aria-hidden
        onPointerDown={(e) => {
          e.preventDefault();
          setDrag({ y: e.clientY, top: scrollRef.current?.scrollTop ?? 0 });
        }}
        onMouseEnter={() => setThumbHover(true)}
        onMouseLeave={() => setThumbHover(false)}
        style={{
          position: 'absolute',
          top: thumb.top,
          right: inset,
          width,
          height: thumb.height,
          borderRadius: width,
          background: colour,
          opacity: visible ? 1 : 0,
          transition: `opacity ${token.motionDurationMid}, background ${token.motionDurationMid}`,
          pointerEvents: visible ? 'auto' : 'none',
          cursor: 'default',
          zIndex: 1,
        }}
      />
    </div>
  );
};

export default OverlayScroll;
