'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import styled, { keyframes } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';
import useIsMobile from '@/lib/useIsMobile';
import { profile } from '@/data/profile';
import { heroSkillBadges } from '@/data/skills';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiFileText,
} from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Animations ── */
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.25), 0 0 60px rgba(14, 165, 233, 0.12); }
  50% { box-shadow: 0 0 32px rgba(16, 185, 129, 0.45), 0 0 80px rgba(14, 165, 233, 0.2); }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
  40% { transform: translateY(-8px) translateX(-50%); }
  60% { transform: translateY(-4px) translateX(-50%); }
`;

const morphBlob = keyframes`
  0%, 100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: rotate(0deg) scale(1); }
  25% { border-radius: 58% 42% 30% 70% / 55% 30% 70% 45%; transform: rotate(90deg) scale(1.05); }
  50% { border-radius: 30% 70% 58% 42% / 70% 55% 45% 30%; transform: rotate(180deg) scale(0.95); }
  75% { border-radius: 70% 30% 42% 58% / 30% 70% 55% 45%; transform: rotate(270deg) scale(1.02); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-50px); filter: blur(8px); }
  to { opacity: 1; transform: translateX(0); filter: blur(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(50px); filter: blur(8px); }
  to { opacity: 1; transform: translateX(0); filter: blur(0); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(32px); filter: blur(6px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

/* ── Styled Components ── */
const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 6rem 0 4rem;
  background: ${({ theme }) => (theme.name === 'dark' ? '#070B14' : theme.colors.bg)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 5.5rem 0 3.5rem;
  }
`;

const BgLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
`;

const GridPattern = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.border}44 1px, transparent 1px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.border}44 1px, transparent 1px);
  background-size: 80px 80px;
  opacity: 0.25;
  mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, black 20%, transparent 100%);
`;

const GradientMesh = styled.div`
  position: absolute;
  width: ${({ $size }) => $size || '500px'};
  height: ${({ $size }) => $size || '500px'};
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  right: ${({ $right }) => $right};
  bottom: ${({ $bottom }) => $bottom};
  background: ${({ $color }) => $color};
  filter: blur(${({ $blur }) => $blur || '100px'});
  opacity: ${({ $opacity }) => $opacity || '0.25'};
  animation: ${morphBlob} ${({ $speed }) => $speed || '15s'} ease-in-out infinite;

  @media (max-width: 768px) {
    animation: none;
    border-radius: 50%;
    width: ${({ $size }) => `${Math.floor((parseInt($size, 10) || 500) * 0.5)}px`};
    height: ${({ $size }) => `${Math.floor((parseInt($size, 10) || 500) * 0.5)}px`};
  }
`;

const ParticleCanvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
`;

const ColorOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background-color: transparent;
  pointer-events: none;
`;

const HeroContainer = styled.div`
  position: relative;
  z-index: 10;
  max-width: 1300px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 2.5rem;
  align-items: center;

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 0 1.25rem;
    gap: 1.75rem;
  }
`;

const TextColumn = styled.div`
  grid-column: span 6 / span 6;

  @media (max-width: 1023px) {
    grid-column: span 1 / span 1;
    order: 2;
  }
`;

const Greeting = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.85rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1.25rem;
  padding: 0.38rem 0.95rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.1)'};
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(52, 211, 153, 0.22)' : 'rgba(16, 185, 129, 0.25)'};
  opacity: 0;
  animation: ${slideUp} 0.7s ease forwards;
  animation-delay: 0.2s;
`;

const NameWrapper = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(3rem, 6vw, 5.25rem);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -2px;
  margin-bottom: 1.25rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 2.85rem;
    margin-bottom: 1rem;
  }
`;

const NameLine = styled.div`
  overflow: hidden;
  display: block;
`;

const NameText = styled.span`
  display: inline-block;
  opacity: 0;
  animation: ${slideInLeft} 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  animation-delay: ${({ $delay }) => $delay || '0.35s'};
  color: ${({ theme }) => theme.colors.text};
`;

const GradientName = styled.span`
  display: inline-block;
  opacity: 0;
  background: ${({ theme }) => theme.colors.gradient};
  background-size: 200% 200%;
  animation-name: ${slideInRight}, ${gradientShift};
  animation-duration: 0.8s, 4s;
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94), ease;
  animation-fill-mode: forwards, none;
  animation-delay: ${({ $delay }) => $delay || '0.5s'}, 0s;
  animation-iteration-count: 1, infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const RoleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.1rem;
  opacity: 0;
  animation: ${fadeIn} 0.5s ease forwards;
  animation-delay: 0.7s;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }
`;

const RoleLine = styled.div`
  width: 36px;
  height: 2px;
  background: ${({ theme }) => theme.colors.accent};
`;

const RoleText = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.accent};
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 600;
`;

const Subtitle = styled.p`
  font-size: clamp(1rem, 1.4vw, 1.15rem);
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 540px;
  line-height: 1.75;
  margin-bottom: 1.75rem;
  opacity: 0;
  animation: ${slideUp} 0.7s ease forwards;
  animation-delay: 0.85s;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    margin-left: auto;
    margin-right: auto;
  }

  strong {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }
`;

const HeroActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  opacity: 0;
  animation: ${slideUp} 0.7s ease forwards;
  animation-delay: 1s;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;

    a {
      width: 100%;
      justify-content: center;
    }
  }
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
  transition: all 0.35s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.75rem;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 0.92rem;
  cursor: pointer;
  transition: all 0.35s ease;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(10px);

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
    color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 8px 25px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.75rem;
  opacity: 0;
  animation: ${slideUp} 0.7s ease forwards;
  animation-delay: 1.15s;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }
`;

const SocialIcon = styled.a`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.05rem;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(10px);
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-4px) rotate(-3deg);
    box-shadow: 0 8px 25px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const ShowcasePlaceholder = styled.div`
  position: relative;
  width: 100%;
  max-width: 470px;
  height: 550px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;

  @media (max-width: 1023px) {
    max-width: 420px;
    height: 490px;
  }

  @media (max-width: 639px) {
    max-width: 330px;
    height: 355px;
  }
`;

const ShowcasePlaceholderGlow = styled.div`
  width: 78%;
  height: 78%;
  border-radius: 9999px;
  background: radial-gradient(
    circle at center,
    rgba(20, 184, 166, 0.16) 0%,
    rgba(14, 165, 233, 0.08) 45%,
    transparent 70%
  );
`;

const HeroCharacterShowcase = dynamic(
  () => import('@/components/HeroCharacterShowcase'),
  {
    ssr: false,
    loading: () => (
      <ShowcasePlaceholder aria-hidden="true">
        <ShowcasePlaceholderGlow />
      </ShowcasePlaceholder>
    ),
  }
);

/* ── Right: 3D Floating Character Showcase & Dual-Arc Orbs ── */
const AvatarColumn = styled.div`
  grid-column: span 6 / span 6;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: 1023px) {
    grid-column: span 1 / span 1;
    order: 1;
  }
`;

const BadgeIconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.05rem;
  color: ${({ $color }) => $color};
`;

/* ── Skill watermark & minimal tech badges ── */
const SkillTitle = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) translateZ(0);
  width: 100%;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(4.5rem, 15vw, 18rem);
  font-weight: 900;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  line-height: 0.88;
  will-change: opacity, transform, visibility;
  letter-spacing: -4px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: clamp(3.5rem, 18vw, 7rem);
    top: 42%;
  }
`;

const SkillBarsContainer = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  inset-inline-start: calc(47% + 98px);
  inset-inline-end: auto;
  pointer-events: none;
  z-index: 5;
  display: flex;
  flex-wrap: wrap;
  align-content: center;
  gap: 0.85rem;
  width: 400px;
  justify-content: flex-start;

  @media (max-width: 1023px) {
    width: 92%;
    inset-inline-end: 4%;
    inset-inline-start: 4%;
    padding-top: 4.5rem;
    align-content: center;
    justify-content: center;
    gap: 0.6rem;
  }
`;

const SkillBarWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.85)' : theme.colors.surface};
  backdrop-filter: blur(10px);
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(255, 255, 255, 0.1)' : theme.colors.border};
  font-size: 0.82rem;
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.colors.shadowLg};
  overflow: hidden;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text};
  visibility: hidden;
  opacity: 0;
  width: 50px;
  will-change: opacity, transform, width, visibility;
  transform: translateZ(0);
`;

const BadgeContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  padding: 0.55rem 1rem;
  gap: 0.55rem;
  width: 100%;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  animation: ${bounce} 2.5s ease infinite;
  cursor: pointer;
  z-index: 10;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}), (max-height: 700px) {
    display: none;
  }
`;

const ScrollMouse = styled.div`
  width: 24px;
  height: 40px;
  border-radius: 12px;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  position: relative;
  animation: ${glow} 3s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    top: 7px;
    left: 50%;
    transform: translateX(-50%);
    width: 3px;
    height: 7px;
    border-radius: 2px;
    background: ${({ theme }) => theme.colors.accent};
  }
`;

const ScrollText = styled.span`
  font-size: 0.65rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

export default function Hero() {
  const { t, isRTL } = useLanguage();
  const isMobile = useIsMobile();
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const textColumnRef = useRef(null);
  const avatarColumnRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showcaseReady, setShowcaseReady] = useState(false);

  const handleShowcaseReady = useCallback(() => {
    setShowcaseReady(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* ── GSAP ScrollTrigger — pin hero & explode orbiting skill badges into bars ── */
  useEffect(() => {
    if (!heroRef.current || isMobile === undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isCompact: '(max-width: 1023px)',
      },
      (context) => {
        const { isDesktop } = context.conditions;
        const compactPhone = window.innerWidth < 520;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: isDesktop ? '+=260%' : '+=180%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.5,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        tl.to(
          textColumnRef.current,
          {
            opacity: 0,
            x: isDesktop ? (isRTL ? 50 : -50) : 0,
            y: isDesktop ? 0 : -24,
            duration: 0.9,
            ease: 'power1.inOut',
          },
          0
        );

        if (isDesktop) {
          tl.to(
            avatarColumnRef.current,
            {
              x: () => {
                const containerW =
                  avatarColumnRef.current?.parentElement?.clientWidth ||
                  Math.min(window.innerWidth, 1300);
                return isRTL ? containerW * 0.28 : -containerW * 0.28;
              },
              duration: 0.9,
              ease: 'power1.inOut',
            },
            0
          );
        } else {
          tl.to(
            avatarColumnRef.current,
            {
              opacity: 0,
              scale: 0.9,
              y: -24,
              duration: 0.75,
              ease: 'power1.inOut',
            },
            0
          );
        }

        tl.to(
          '.scroll-indicator-hero',
          {
            opacity: 0,
            duration: 0.3,
          },
          0
        );

        const orbitalBadges = gsap.utils.toArray('.orbital-badge');
        const skillBars = gsap.utils.toArray('.skill-bar-wrapper');

        tl.set('.hero-color-overlay', { backgroundColor: 'transparent' }, 0);
        tl.set(skillBars, { autoAlpha: 0, width: 50, scale: 0.2 }, 0);
        tl.set('.skill-title', { autoAlpha: 0 }, 0);

        tl.to(
          '.skill-title',
          {
            autoAlpha: 0.07,
            duration: 1.8,
            ease: 'power2.out',
          },
          0.6
        );

        orbitalBadges.forEach((badge, index) => {
          const startTime = 0.4 + index * 0.1;
          const impactTime = startTime + 0.26;

          const angle = (Math.PI * 2 * index) / orbitalBadges.length;
          const radius = isDesktop ? 260 : 110;
          const targetX = Math.cos(angle) * radius * (isRTL ? -1 : 1);
          const targetY = Math.sin(angle) * radius;

          tl.to(
            badge,
            {
              x: targetX,
              y: targetY,
              duration: 0.26,
              ease: 'power2.in',
            },
            startTime
          );

          tl.to(
            badge,
            {
              scale: 2.2,
              autoAlpha: 0,
              duration: 0.14,
              ease: 'power1.out',
            },
            impactTime
          );

          const skillBar = skillBars[index];
          if (skillBar) {
            const targetWidth = compactPhone ? '48%' : 190;
            tl.to(
              skillBar,
              {
                autoAlpha: 1,
                scale: 1,
                width: targetWidth,
                duration: 0.32,
                ease: 'back.out(1.4)',
              },
              impactTime
            );
          }
        });
      }
    );

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [isRTL, isMobile, showcaseReady]);

  /* ── Particle Field ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isMobile === undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    let resizeTimeout;
    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 100);
    };
    window.addEventListener('resize', handleResize);

    const count = isMobile ? 15 : Math.min(70, Math.floor(window.innerWidth / 18));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        hue: Math.random() > 0.5 ? 160 : 200,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my } = mouseRef.current;

      particles.forEach((p, i) => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 32400) {
          const dist = Math.sqrt(distSq);
          const force = (180 - dist) / 180;
          p.x -= dx * force * 0.015;
          p.y -= dy * force * 0.015;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${p.opacity})`;
        ctx.fill();

        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const dist2Sq = dx2 * dx2 + dy2 * dy2;

            if (dist2Sq < 16900) {
              const d = Math.sqrt(dist2Sq);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `hsla(${p.hue}, 65%, 55%, ${0.12 * (1 - d / 130)})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      });
      animId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!animId) animate();
      } else if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    });
    observer.observe(heroRef.current);

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const titleParts = (t('skills.title') || 'Skills & Technologies').split(' ');
  const titleFirst = titleParts.slice(0, Math.ceil(titleParts.length / 2)).join(' ');
  const titleSecond = titleParts.slice(Math.ceil(titleParts.length / 2)).join(' ');

  return (
    <HeroSection id="hero" ref={heroRef}>
      <BgLayer>
        <GridPattern />
        <ColorOverlay className="hero-color-overlay" />
        <GradientMesh
          $color="radial-gradient(circle, #10B981, #059669)"
          $size="600px"
          $top="-15%"
          $left="5%"
          $speed="18s"
          $blur="120px"
          $opacity="0.2"
        />
        <GradientMesh
          $color="radial-gradient(circle, #0EA5E9, #38BDF8)"
          $size="450px"
          $top="60%"
          $right="0%"
          $speed="22s"
          $blur="100px"
          $opacity="0.15"
        />
        <GradientMesh
          $color="radial-gradient(circle, #6366F1, #818CF8)"
          $size="350px"
          $bottom="-10%"
          $left="30%"
          $speed="25s"
          $blur="90px"
          $opacity="0.12"
        />
        <ParticleCanvas ref={canvasRef} />
      </BgLayer>

      <HeroContainer>
        <SkillTitle className="skill-title" aria-hidden="true">
          <span>{titleFirst}</span>
          <br />
          <span>{titleSecond}</span>
        </SkillTitle>

        <TextColumn ref={textColumnRef}>
          <Greeting>
            {t('hero.greeting')}
          </Greeting>

          <NameWrapper>
            <NameLine>
              <NameText $delay="0.35s">{t('hero.name')} </NameText>
            </NameLine>
            <NameLine>
              <GradientName $delay="0.5s">{t('hero.lastName')}</GradientName>
            </NameLine>
          </NameWrapper>

          <RoleWrapper>
            <RoleLine />
            <RoleText>{t('hero.role')}</RoleText>
          </RoleWrapper>

          <Subtitle>
            {t('hero.subtitle')} <strong>{t('hero.subtitleHighlight')}</strong>{' '}
            {t('hero.subtitleEnd')}
          </Subtitle>

          <HeroActions>
            <PrimaryBtn
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('projects');
              }}
            >
              {t('hero.viewWork')} →
            </PrimaryBtn>
            <SecondaryBtn
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiFileText />
              {t('hero.downloadResume')}
            </SecondaryBtn>
            <SecondaryBtn
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
            >
              {t('hero.getInTouch')}
            </SecondaryBtn>
          </HeroActions>

          <SocialLinks>
            <SocialIcon
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FiGithub />
            </SocialIcon>
            <SocialIcon
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FiLinkedin />
            </SocialIcon>
            <SocialIcon
              href={`mailto:${profile.email}`}
              aria-label="Email"
              title={profile.email}
            >
              <FiMail />
            </SocialIcon>
          </SocialLinks>
        </TextColumn>

        <AvatarColumn ref={avatarColumnRef}>
          <HeroCharacterShowcase
            heroRef={heroRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            isRTL={isRTL}
            onReady={handleShowcaseReady}
          />
        </AvatarColumn>

        <SkillBarsContainer>
          {heroSkillBadges.map((badge) => {
            const IconComponent = badge.icon;
            return (
              <SkillBarWrapper key={`skill-${badge.name}`} className="skill-bar-wrapper">
                <BadgeContent>
                  <BadgeIconWrap $color={badge.color}>
                    <IconComponent aria-hidden="true" />
                  </BadgeIconWrap>
                  <span>{badge.name}</span>
                </BadgeContent>
              </SkillBarWrapper>
            );
          })}
        </SkillBarsContainer>
      </HeroContainer>

      <ScrollIndicator className="scroll-indicator-hero" onClick={() => scrollTo('about')}>
        <ScrollMouse />
        <ScrollText>{t('hero.scroll')}</ScrollText>
      </ScrollIndicator>
    </HeroSection>
  );
}
