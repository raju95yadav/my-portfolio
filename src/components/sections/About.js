'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import styled, { useTheme, keyframes } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';
import useIsMobile from '@/lib/useIsMobile';
import { profile } from '@/data/profile';
import {
  FiFileText,
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiAward,
  FiZap,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';

const DESK_ITEMS = ['default', 'laptop', 'monitor', 'coffee', 'trophy'];

const FEATURED_BUILDS = [
  {
    id: 'talksphere',
    name: 'TalkSphere',
    tag: 'Socket.io • WebRTC • Gemini AI',
    summary: 'Real-time P2P voice/video & AI chat (<150ms signaling).',
    url: 'https://talk-sphere-pi.vercel.app/',
  },
  {
    id: 'glambeauty',
    name: 'Glam-Beauty',
    tag: 'JWT RBAC • Razorpay • Recharts',
    summary: 'Dual-portal e-commerce with idempotent webhooks & analytics.',
    url: 'https://beauty-glam-five.vercel.app',
  },
];

const CORE_STACK = ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'WebRTC', 'Socket.io'];

const shimmer = keyframes`
  0% { opacity: 0.45; }
  50% { opacity: 0.8; }
  100% { opacity: 0.45; }
`;

const CanvasSkeleton = styled.div`
  position: absolute;
  inset: 0;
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
      <SkeletonPill>Loading 3D Command Center...</SkeletonPill>
    </CanvasSkeleton>
  ),
});

const AboutSection = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  background-color: transparent;
  overflow: hidden;
  font-family: ${({ theme }) => theme.fonts.body};

  @media (min-width: 769px) {
    height: 100vh;
    height: 100dvh;
    min-height: 760px;
    touch-action: none;
  }
`;

const UILayer = styled.div`
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  z-index: 10;
  pointer-events: none;
  padding: 4.75rem 0.9rem 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 7rem;

  @media (min-width: 640px) {
    padding: 5.5rem 1.5rem 1.5rem;
  }

  @media (min-width: 769px) {
    position: absolute;
    inset: 0;
    min-height: 0;
    gap: 0.75rem;
    padding: 5.75rem 2.5rem 1.75rem;
  }
`;

const HeaderBox = styled.header`
  max-width: 40rem;
  width: 100%;
  pointer-events: auto;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 1rem 1.1rem;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: 640px) {
    padding: 1.2rem 1.45rem;
  }
`;

const HeaderTopRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background-color: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(16, 185, 129, 0.1)'};
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.7rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const TldrToggleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.72rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 700;
  border: 1px solid
    ${({ $open, theme }) => ($open ? theme.colors.accent : theme.colors.border)};
  background: ${({ $open, theme }) =>
    $open ? `${theme.colors.accent}22` : theme.colors.bgSecondary};
  color: ${({ $open, theme }) => ($open ? theme.colors.accent : theme.colors.text)};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const TldrDrawer = styled.div`
  margin-bottom: 0.85rem;
  padding: 0.85rem 0.95rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(7, 11, 20, 0.88)' : theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

const TldrAvailability = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.71rem;
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 600;
  line-height: 1.45;
`;

const TldrActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const TldrLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.gradient : theme.colors.surface};
  color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.colors.text)};
  border: 1px solid
    ${({ $primary, theme }) => ($primary ? 'transparent' : theme.colors.border)};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.colors.accent)};
  }
`;

const InfoContent = styled.div`
  min-width: 0;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.35rem;
`;

const CardIcon = styled.span`
  font-size: 1.65rem;
  line-height: 1;
`;

const CardTitle = styled.h2`
  font-size: clamp(1.35rem, 2.8vw, 2rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.025em;
  margin: 0;
`;

const HighlightStrip = styled.div`
  display: inline-block;
  margin-bottom: 0.45rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.55;
  margin: 0;
`;

const StackPillsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.6rem;
`;

const StackPill = styled.span`
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.05)'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

const BuildSwitcherBox = styled.div`
  margin-top: 0.65rem;
  padding: 0.6rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.65)' : theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

const BuildTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const BuildTabBtn = styled.button`
  padding: 0.24rem 0.6rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 700;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.border)};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.accent}20` : 'transparent'};
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
`;

const BuildMetaText = styled.p`
  margin: 0;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.45;
`;

const ActionCtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  margin-top: 0.75rem;
`;

const HudCtaBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.48rem 0.95rem;
  min-height: 36px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const HudCtaLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.48rem 0.95rem;
  min-height: 36px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const QuickSelectRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const QuickSelectBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.34rem 0.7rem;
  min-height: 32px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.border)};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.accent}22` : theme.colors.bgSecondary};
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const KeyboardHint = styled.span`
  display: none;

  @media (min-width: 769px) {
    display: inline-flex;
    margin-inline-start: auto;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.64rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const BottomBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  pointer-events: auto;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 0.9rem 1.15rem;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: 640px) {
    padding: 1rem 1.5rem;
    gap: 1rem;
  }
`;

const MetricsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1.25rem;
  width: 100%;

  @media (min-width: 540px) {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    align-items: center;
    width: auto;
  }
`;

const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const MetricVal = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.25rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const MetricLbl = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ResumeBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1.35rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.25s ease;

  @media (max-width: 539px) {
    width: 100%;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px ${({ theme }) => theme.colors.accentGlow};
  }
`;

export default function About() {
  const { t, isRTL } = useLanguage();
  const themeContext = useTheme();
  const isMobile = useIsMobile();
  const sectionRef = useRef(null);
  const [activeKey, setActiveKey] = useState('default');
  const [selectedBuildIdx, setSelectedBuildIdx] = useState(0);
  const [tldrOpen, setTldrOpen] = useState(false);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const activeKeyRef = useRef('default');
  const selectionSourceRef = useRef('pill');
  const isInViewRef = useRef(false);

  const itemsMap = t('about.items') || {};
  const metrics = Array.isArray(t('about.metrics')) ? t('about.metrics') : profile.metrics;

  const handleSelectItem = useCallback((dataKey, source = 'pill') => {
    const nextKey = DESK_ITEMS.includes(dataKey) ? dataKey : 'default';
    selectionSourceRef.current = source;
    if (activeKeyRef.current === nextKey) return;
    activeKeyRef.current = nextKey;
    setActiveKey(nextKey);
  }, []);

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
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;

      e.preventDefault();
      const idx = DESK_ITEMS.indexOf(activeKeyRef.current);
      const step = e.key === 'ArrowRight' ? (isRTL ? -1 : 1) : isRTL ? 1 : -1;
      const nextIdx = (idx + step + DESK_ITEMS.length) % DESK_ITEMS.length;
      handleSelectItem(DESK_ITEMS[nextIdx], 'pill');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleSelectItem, isRTL]);

  const scrollToSection = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewCertificate = () => {
    scrollToSection('#experience');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('open-nit-certificate'));
    }, 450);
  };

  const activeBuild = FEATURED_BUILDS[selectedBuildIdx] || FEATURED_BUILDS[0];

  const renderActiveHudBody = () => {
    const baseItem = itemsMap[activeKey] || itemsMap.default || {};

    if (activeKey === 'laptop') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '💻'}</CardIcon>
            <CardTitle>{baseItem.title || 'Full-Stack MERN'}</CardTitle>
          </TitleRow>
          <HighlightStrip>Core Stack &amp; Real-Time Engineering Focus</HighlightStrip>
          <CardDesc>
            Architecting low-latency P2P media tools and role-based e-commerce platforms across
            the modern JavaScript stack.
          </CardDesc>
          <StackPillsRow>
            {CORE_STACK.map((tech) => (
              <StackPill key={tech}>{tech}</StackPill>
            ))}
          </StackPillsRow>
          <ActionCtaRow>
            <HudCtaLink
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub size={14} />
              <span>View GitHub Profile</span>
              <FiArrowUpRight size={14} />
            </HudCtaLink>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    if (activeKey === 'monitor') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '🎓'}</CardIcon>
            <CardTitle>Featured Builds</CardTitle>
          </TitleRow>
          <HighlightStrip>Production Deployments on Vercel</HighlightStrip>
          <BuildSwitcherBox>
            <BuildTabs role="tablist" aria-label="Featured build preview">
              {FEATURED_BUILDS.map((build, idx) => (
                <BuildTabBtn
                  key={build.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedBuildIdx === idx}
                  $active={selectedBuildIdx === idx}
                  onClick={() => setSelectedBuildIdx(idx)}
                >
                  {build.name}
                </BuildTabBtn>
              ))}
            </BuildTabs>
            <BuildMetaText>
              <strong>{activeBuild.tag}</strong> — {activeBuild.summary}
            </BuildMetaText>
          </BuildSwitcherBox>
          <ActionCtaRow>
            <HudCtaLink
              href={activeBuild.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Launch Live Demo</span>
              <FiArrowUpRight size={14} />
            </HudCtaLink>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    if (activeKey === 'coffee') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '☕'}</CardIcon>
            <CardTitle>{baseItem.title || 'Real-Time & AI Craft'}</CardTitle>
          </TitleRow>
          <HighlightStrip>Clean REST APIs • Real-Time Architecture • 2 AM Debugging</HighlightStrip>
          <CardDesc>
            Obsessed with predictable API contracts, idempotent webhook flows, MongoDB aggregation
            pipelines, and tracing WebRTC ICE edge cases until latency drops below 150ms.
          </CardDesc>
          <ActionCtaRow>
            <HudCtaBtn type="button" onClick={() => scrollToSection('#contact')}>
              <span>Let&apos;s Connect</span>
              <FiArrowDown size={14} />
            </HudCtaBtn>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    if (activeKey === 'trophy') {
      return (
        <InfoContent>
          <TitleRow>
            <CardIcon>{baseItem.icon || '🏆'}</CardIcon>
            <CardTitle>{baseItem.title || 'NIT Jamshedpur Intern ’26'}</CardTitle>
          </TitleRow>
          <HighlightStrip>7.68 CGPA (7.80 Sem VI SGPA) • B.Tech CSE @ GGV</HighlightStrip>
          <CardDesc>
            Completed Summer Internship at Dept. of CSE, NIT Jamshedpur (June–July 2026) under Dr.
            Dinesh Kumar on Blockchain-based Access Control for Healthcare EHR.
          </CardDesc>
          <ActionCtaRow>
            <HudCtaBtn type="button" onClick={handleViewCertificate}>
              <FiAward size={14} />
              <span>View NIT Certificate</span>
            </HudCtaBtn>
          </ActionCtaRow>
        </InfoContent>
      );
    }

    return (
      <InfoContent>
        <TitleRow>
          <CardIcon>{baseItem.icon || '🚀'}</CardIcon>
          <CardTitle>{baseItem.title || 'Command Center'}</CardTitle>
        </TitleRow>
        <HighlightStrip>
          B.Tech CSE &apos;27 • NIT Jamshedpur Intern • 3 Production-Grade Systems
        </HighlightStrip>
        <CardDesc>
          Full-Stack MERN &amp; Real-Time Systems Engineer shipping end-to-end applications — from
          Socket.io / WebRTC AI platforms to Razorpay e-commerce and Hyperledger EHR research.
        </CardDesc>
        <ActionCtaRow>
          <HudCtaBtn type="button" onClick={() => scrollToSection('#projects')}>
            <span>Jump to Projects</span>
            <FiArrowDown size={14} />
          </HudCtaBtn>
        </ActionCtaRow>
      </InfoContent>
    );
  };

  return (
    <AboutSection id="about" ref={sectionRef} $isRTL={isRTL}>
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
          <SkeletonPill>Initializing 3D Command Center...</SkeletonPill>
        </CanvasSkeleton>
      )}

      <UILayer>
        <HeaderBox>
          <HeaderTopRow>
            <Badge>{t('about.badge')}</Badge>
            <TldrToggleBtn
              type="button"
              $open={tldrOpen}
              aria-expanded={tldrOpen}
              onClick={() => setTldrOpen((prev) => !prev)}
            >
              <FiZap size={12} />
              <span>Recruiter TL;DR</span>
              {tldrOpen ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
            </TldrToggleBtn>
          </HeaderTopRow>

          {tldrOpen && (
            <TldrDrawer aria-label="Recruiter TL;DR summary">
              <TldrAvailability>
                Open to Full-Stack / Frontend Internships &amp; Full-Time Roles • React, Next.js,
                Node.js, MongoDB, WebRTC, Socket.io
              </TldrAvailability>
              <TldrActionsRow>
                <TldrLink
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  $primary
                >
                  <FiFileText size={12} />
                  <span>Resume PDF</span>
                </TldrLink>
                <TldrLink
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub size={12} />
                  <span>GitHub</span>
                </TldrLink>
                <TldrLink
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiLinkedin size={12} />
                  <span>LinkedIn</span>
                </TldrLink>
                <TldrLink
                  href="https://talk-sphere-pi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>TalkSphere</span>
                  <FiArrowUpRight size={11} />
                </TldrLink>
                <TldrLink
                  href="https://beauty-glam-five.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Glam-Beauty</span>
                  <FiArrowUpRight size={11} />
                </TldrLink>
              </TldrActionsRow>
            </TldrDrawer>
          )}

          {renderActiveHudBody()}

          <QuickSelectRow aria-label="Desk items">
            {DESK_ITEMS.map((key) => {
              const item = itemsMap[key];
              if (!item) return null;
              return (
                <QuickSelectBtn
                  key={key}
                  type="button"
                  $active={activeKey === key}
                  onClick={() => handleSelectItem(key, 'pill')}
                >
                  <span>{item.icon}</span>
                  <span>{key === 'default' ? 'Overview' : key}</span>
                </QuickSelectBtn>
              );
            })}
            <KeyboardHint aria-hidden="true">← / → to explore</KeyboardHint>
          </QuickSelectRow>
        </HeaderBox>

        <BottomBar>
          <MetricsRow>
            {metrics.map((m) => (
              <MetricItem key={m.label}>
                <MetricVal>{m.value}</MetricVal>
                <MetricLbl>{m.label}</MetricLbl>
              </MetricItem>
            ))}
          </MetricsRow>
          <ResumeBtn href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FiFileText />
            <span>{t('about.downloadCv')}</span>
          </ResumeBtn>
        </BottomBar>
      </UILayer>
    </AboutSection>
  );
}
