'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import styled, { useTheme, keyframes } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';
import useIsMobile from '@/lib/useIsMobile';

const DESK_ITEMS = ['default', 'laptop', 'monitor', 'coffee', 'trophy'];

const DESK_COPY = {
  default: {
    icon: '🚀',
    title: 'Command Center',
    desc: 'Click or hover any object on my 3D desk to explore my MERN stack, GGV CSE journey, and NIT Jamshedpur research.',
  },
  laptop: {
    icon: '💻',
    title: 'Full-Stack Expertise',
    desc: 'Building TalkSphere (WebRTC, Socket.io, Gemini AI) and Glam-Beauty (Razorpay, RBAC, Recharts) end to end.',
  },
  monitor: {
    icon: '🎓',
    title: 'B.Tech CSE @ GGV',
    desc: 'Guru Ghasidas Vishwavidyalaya (2023–2027) • 7.68 CGPA. Shipping real-time and e-commerce apps to production.',
  },
  coffee: {
    icon: '☕',
    title: 'Real-Time & AI Craft',
    desc: 'Obsessed with clean REST APIs, MongoDB aggregation pipelines, and low-latency P2P media experiences.',
  },
  trophy: {
    icon: '🏆',
    title: 'NIT Jamshedpur Intern ’26',
    desc: 'Summer Intern at Dept. of CSE, NIT Jamshedpur (2026) — Blockchain-based Access Control for Healthcare EHR.',
  },
};

const shimmer = keyframes`
  0% { opacity: 0.45; }
  50% { opacity: 0.8; }
  100% { opacity: 0.45; }
`;

const CanvasSkeleton = styled.div`
  position: relative;
  width: 100%;
  height: 52svh;
  min-height: 300px;
  z-index: 2;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(
    circle at 55% 50%,
    rgba(16, 185, 129, 0.08) 0%,
    rgba(14, 165, 233, 0.04) 40%,
    transparent 70%
  );

  @media (min-width: 640px) {
    position: absolute;
    inset: 0;
    height: 100%;
    min-height: 0;
  }
`;

const SkeletonPill = styled.div`
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.border};
  animation: ${shimmer} 1.4s ease-in-out infinite;
`;

const DeskCanvas3D = dynamic(() => import('@/components/DeskCanvas3D'), {
  ssr: false,
  loading: () => (
    <CanvasSkeleton aria-hidden="true">
      <SkeletonPill>Loading 3D Desk...</SkeletonPill>
    </CanvasSkeleton>
  ),
});

const AboutSection = styled.section`
  position: relative;
  width: 100%;
  min-height: 85svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  padding: 5rem 1rem 1.5rem;
  background-color: transparent;
  overflow: hidden;
  font-family: ${({ theme }) => theme.fonts.body};
  touch-action: pan-y;

  @media (min-width: 640px) {
    display: block;
    min-height: 100vh;
    min-height: 100dvh;
    padding: 0;
  }

  @media (min-width: 1025px) {
    touch-action: none;
  }
`;

const EditorialOverlay = styled.header`
  position: relative;
  z-index: 10;
  pointer-events: none;
  width: 100%;
  max-width: 24rem;

  @media (min-width: 640px) {
    position: absolute;
    top: 5.5rem;
    ${({ $isRTL }) => ($isRTL ? 'right: 1.5rem;' : 'left: 1.5rem;')}
    max-width: 24rem;
  }

  @media (min-width: 1025px) {
    top: 6rem;
    ${({ $isRTL }) => ($isRTL ? 'right: 2rem;' : 'left: 2rem;')}
    max-width: 32rem;
  }

  @media (min-width: 1280px) {
    ${({ $isRTL }) => ($isRTL ? 'right: 4rem;' : 'left: 4rem;')}
  }
`;

const Badge = styled.div`
  display: inline-block;
  padding: 0.25rem 0.875rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${({ theme }) => (theme.name === 'dark' ? '#34d399' : '#059669')};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(2, 44, 34, 0.35)' : 'rgba(16, 185, 129, 0.1)'};
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(52, 211, 153, 0.3)' : 'rgba(5, 150, 105, 0.3)'};
`;

const Headline = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 1rem 0 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.5rem, 3.2vw, 2.625rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: ${({ theme }) => (theme.name === 'dark' ? '#ffffff' : theme.colors.text)};
`;

const HeadlineIcon = styled.span`
  flex-shrink: 0;
  line-height: 1;
`;

const Description = styled.p`
  margin: 0.75rem 0 0;
  max-width: 28rem;
  font-size: 0.875rem;
  line-height: 1.625;
  color: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(203, 213, 225, 0.9)' : theme.colors.textSecondary};

  @media (min-width: 640px) {
    font-size: 1rem;
  }
`;

const HintText = styled.p`
  margin: 0.75rem 0 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  color: ${({ theme }) => (theme.name === 'dark' ? '#94a3b8' : theme.colors.textMuted)};
`;

const ResetViewBtn = styled.button`
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.85rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => (theme.name === 'dark' ? '#34d399' : '#059669')};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(6, 78, 59, 0.35)' : 'rgba(16, 185, 129, 0.12)'};
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(52, 211, 153, 0.35)' : 'rgba(5, 150, 105, 0.35)'};
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-1px);
  }
`;

export default function About() {
  const { isRTL } = useLanguage();
  const themeContext = useTheme();
  const isMobile = useIsMobile();
  const sectionRef = useRef(null);
  const [activeKey, setActiveKey] = useState('default');
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const activeKeyRef = useRef('default');
  const selectionSourceRef = useRef('hover');
  const isInViewRef = useRef(false);

  const handleSelectItem = useCallback((dataKey, source = 'hover') => {
    const nextKey = DESK_ITEMS.includes(dataKey) ? dataKey : 'default';
    selectionSourceRef.current = source;
    if (activeKeyRef.current === nextKey) return;
    activeKeyRef.current = nextKey;
    setActiveKey(nextKey);
  }, []);

  const handleResetView = useCallback(() => {
    handleSelectItem('default', 'hover');
  }, [handleSelectItem]);

  const handleCanvasReady = useCallback(() => {
    setIsCanvasReady(true);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    const onKeyDown = (e) => {
      if (!isInViewRef.current) return;
      if (document.querySelector('[role="dialog"]')) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' && activeKeyRef.current !== 'default') {
        handleResetView();
        return;
      }

      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const idx = DESK_ITEMS.indexOf(activeKeyRef.current);
      const step = e.key === 'ArrowRight' ? (isRTL ? -1 : 1) : isRTL ? 1 : -1;
      const nextIdx = (idx + step + DESK_ITEMS.length) % DESK_ITEMS.length;
      const nextKey = DESK_ITEMS[nextIdx];
      handleSelectItem(nextKey, nextKey === 'default' ? 'hover' : 'click');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleSelectItem, handleResetView, isRTL]);

  const activeContent = DESK_COPY[activeKey] || DESK_COPY.default;

  return (
    <AboutSection id="about" ref={sectionRef} $isRTL={isRTL}>
      <EditorialOverlay $isRTL={isRTL}>
        <Badge>3D INTERACTIVE PROFILE</Badge>
        <Headline>
          <HeadlineIcon aria-hidden="true">{activeContent.icon}</HeadlineIcon>
          <span>{activeContent.title}</span>
        </Headline>
        <Description>{activeContent.desc}</Description>

        {activeKey === 'default' ? (
          <HintText>Click any object on the desk to inspect</HintText>
        ) : (
          <ResetViewBtn type="button" onClick={handleResetView}>
            ← Back to Overview
          </ResetViewBtn>
        )}
      </EditorialOverlay>

      <DeskCanvas3D
        isMobile={isMobile}
        themeContext={themeContext}
        activeKeyRef={activeKeyRef}
        selectionSourceRef={selectionSourceRef}
        onSelectItem={handleSelectItem}
        onReady={handleCanvasReady}
      />
      {!isCanvasReady && (
        <CanvasSkeleton aria-hidden="true">
          <SkeletonPill>Loading 3D Desk...</SkeletonPill>
        </CanvasSkeleton>
      )}
    </AboutSection>
  );
}
