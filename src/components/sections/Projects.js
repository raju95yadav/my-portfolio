'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { projects } from '@/data/projects';
import ProjectCaseStudyModal from '@/components/ProjectCaseStudyModal';
import {
  FiArrowUpRight,
  FiGithub,
  FiShield,
  FiExternalLink,
  FiLayers,
  FiCopy,
  FiCheck,
  FiKey,
} from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = styled.section`
  position: relative;
  background-color: ${({ theme }) => theme.colors.bg};
  color: ${({ theme }) => theme.colors.text};
  z-index: 5;
  overflow: clip;

  .custom-projects-cursor {
    pointer-events: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #ffffff;
    mix-blend-mode: difference;
    z-index: 9999;
    opacity: 0;
    transition: width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
    will-change: transform, width, height;
    @media (pointer: coarse), (max-width: 767px) {
      display: none;
    }
  }
  .custom-projects-cursor.active {
    opacity: 1;
  }
  .custom-projects-cursor.hovered {
    width: 72px;
    height: 72px;
    background: rgba(255, 255, 255, 1);
  }
`;

const StickyContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 100%;
  background-color: ${({ theme }) => theme.colors.bg};
  display: flex;
  flex-direction: column;
  padding: 4rem 0 3rem;

  @media (min-width: 768px) {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    direction: ltr;
    padding: 5rem 0 1.5rem;
  }
`;

const HeaderBar = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 1.25rem 1.25rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  z-index: 30;
  flex-shrink: 0;
  pointer-events: none;

  @media (min-width: 640px) {
    padding: 0 2rem 1.25rem;
  }

  @media (min-width: 768px) {
    padding: 0 2rem 0.65rem;
  }
`;

const Header = styled.header`
  min-width: 0;
`;

const HeaderTitle = styled.h2`
  font-family: var(--font-anton), 'Anton', ${({ theme }) => theme.fonts.heading};
  letter-spacing: 0.08em;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  line-height: 1.15;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const ScrollHintWrapper = styled.div`
  display: none;
  flex-shrink: 0;

  @media (min-width: 768px) {
    display: block;
  }
`;

const ScrollHintText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  margin: 0;
`;

const ProgressBarWrapper = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: block;
    position: relative;
    height: 2px;
    width: calc(100% - 4rem);
    max-width: 1136px;
    margin: 0.75rem auto 0;
    background-color: ${({ theme }) => theme.colors.border};
    z-index: 30;
    pointer-events: none;
    flex-shrink: 0;
  }
`;

const ProgressBar = styled.div`
  height: 100%;
  background: ${({ theme }) => theme.colors.gradient};
  transform-origin: left;
  transform: scaleX(0);
  will-change: transform;
`;

const SlidesViewport = styled.div`
  width: 100%;
  position: relative;

  @media (min-width: 768px) {
    flex: 1;
    min-height: 0;
    overflow: hidden;
    display: flex;
    align-items: center;
  }
`;

const ScrollContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  width: 100%;
  padding: 0 1rem;

  @media (min-width: 640px) and (max-width: 767px) {
    padding: 0 1.5rem;
  }

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    gap: 0;
    padding: 0;
    height: 100%;
    width: max-content;
    will-change: transform;
    direction: ltr;
  }
`;

const Slide = styled.article`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.colors.bg};

  @media (min-width: 768px) {
    width: 100vw;
    height: 100%;
    overflow: hidden;
    padding: 0.5rem 2rem;
  }
`;

const ProjectCardFrame = styled.div`
  width: 100%;
  max-width: 580px;
  background-color: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.colors.shadowLg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }

  @media (min-width: 768px) {
    max-width: 720px;
    max-height: calc(100% - 0.75rem);
  }

  @media (min-width: 960px) {
    max-width: 1020px;
  }
`;

const BrowserBar = styled.div`
  height: 2.25rem;
  background-color: ${({ theme }) => (theme.name === 'dark' ? '#161B2E' : '#e5e7eb')};
  display: flex;
  align-items: center;
  padding: 0 1rem;
  gap: 0.45rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
`;

const Dot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${(props) => props.$color};
  flex-shrink: 0;
`;

const BrowserAddressBar = styled.div`
  flex: 1;
  min-width: 0;
  height: 1.35rem;
  background-color: ${({ theme }) => (theme.name === 'dark' ? '#0D1221' : '#f9fafb')};
  border-radius: 6px;
  margin-left: 0.65rem;
  padding: 0 0.75rem;
  display: flex;
  align-items: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  color: ${({ theme }) => theme.colors.textMuted};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: 100%;

  @media (min-width: 960px) {
    display: grid;
    grid-template-columns: 1.06fr 0.94fr;
    min-height: 410px;
    max-height: min(530px, calc(100dvh - 10rem));
  }
`;

const PreviewPane = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${({ theme }) => (theme.name === 'dark' ? '#070B14' : '#f1f5f9')};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;

  @media (min-width: 768px) and (max-width: 959px) {
    aspect-ratio: 16 / 8.5;
    max-height: 235px;
  }

  @media (min-width: 960px) {
    aspect-ratio: auto;
    height: 100%;
    min-height: 380px;
    border-bottom: none;
    border-right: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const ProjectImageWrapper = styled.div`
  position: absolute;
  inset: 0;
  will-change: transform;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);

  img {
    object-position: top center;
  }

  ${ProjectCardFrame}:hover & {
    transform: scale(1.035);
  }
`;

const PreviewVignette = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    to top,
    rgba(7, 11, 20, 0.25) 0%,
    transparent 32%
  );
`;

const ProjectInfo = styled.div`
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.62rem;
  padding: 1.15rem;
  min-width: 0;
  direction: ${({ $isRTL }) => ($isRTL ? 'rtl' : 'ltr')};
  background: ${({ theme }) => theme.colors.surface};

  @media (min-width: 640px) {
    padding: 1.35rem 1.65rem;
  }

  @media (min-width: 768px) and (max-width: 959px) {
    padding: 1.1rem 1.45rem 1.25rem;
    gap: 0.5rem;
  }

  @media (min-width: 960px) {
    padding: 1.4rem 1.65rem;
    overflow-y: auto;
  }
`;

const ProjectRole = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(0.68rem, 1.3vw, 0.78rem);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 700;
  margin: 0;
`;

const RoleIndex = styled.span`
  font-weight: 700;
  margin-right: 0.45rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CardProjectTitle = styled.h4`
  font-size: clamp(1.3rem, 2.4vw, 1.85rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  line-height: 1.15;
`;

const ProjectDescText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: clamp(0.84rem, 1.2vw, 0.92rem);
  line-height: 1.6;
  margin: 0;
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const TechPill = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  padding: 0.24rem 0.55rem;
  border-radius: 6px;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(26,26,46,0.05)'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

const QuickAccessBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.55rem 0.75rem;
  border-radius: 10px;
  width: 100%;
  min-width: 0;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.75)' : 'rgba(16, 185, 129, 0.06)'};
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(52, 211, 153, 0.22)' : 'rgba(16, 185, 129, 0.28)'};
`;

const QuickAccessTitle = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.64rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: ${({ theme }) => theme.colors.accent};
`;

const CredentialItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-width: 0;
  flex-wrap: wrap;
`;

const CredentialText = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
  word-break: break-word;
  min-width: 0;

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 700;
  }
`;

const CopyCredButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.22rem 0.5rem;
  border-radius: 6px;
  flex-shrink: 0;
  background: ${({ $copied, theme }) =>
    $copied
      ? 'rgba(16, 185, 129, 0.18)'
      : theme.name === 'dark'
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(15, 23, 42, 0.06)'};
  border: 1px solid
    ${({ $copied, theme }) =>
      $copied ? theme.colors.accent : theme.colors.border};
  color: ${({ $copied, theme }) =>
    $copied ? theme.colors.accent : theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.65rem;
  font-weight: 600;
  transition: border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.2rem;
  width: 100%;

  @media (max-width: 479px) {
    flex-direction: column;
  }
`;

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 1.05rem;
  min-height: 38px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const SecondaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 0.95rem;
  min-height: 38px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: border-color 0.25s ease, color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 0.95rem;
  min-height: 38px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.08)'};
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(52, 211, 153, 0.35)' : 'rgba(16, 185, 129, 0.35)'};
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
  }
`;

export default function Projects() {
  const { t, isRTL } = useLanguage();
  const translatedItems = t('projects.items') || [];

  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const cursorRef = useRef(null);

  const [sectionHeight, setSectionHeight] = useState('auto');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopyCredential = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth < 768) {
        setSectionHeight('auto');
        return;
      }
      const totalHeight = (projects.length - 1) * window.innerWidth + window.innerHeight * 1.15;
      setSectionHeight(`${totalHeight}px`);
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mm;
    const timer = setTimeout(() => {
      mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        gsap.set(containerRef.current, { x: 0 });
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: 'left' });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        });

        tl.to({}, { duration: 0.05 });

        tl.to(
          containerRef.current,
          {
            x: () => -(projects.length - 1) * window.innerWidth,
            ease: 'none',
            duration: 0.95,
          },
          0.05
        );

        if (progressBarRef.current) {
          tl.to(
            progressBarRef.current,
            {
              scaleX: 1,
              ease: 'none',
              duration: 0.95,
            },
            0.05
          );
        }

        const slides = containerRef.current.querySelectorAll('.slide');
        slides.forEach((slide) => {
          const imgEl = slide.querySelector('.parallax-bg img') || slide.querySelector('.parallax-bg');
          if (imgEl) {
            gsap.set(imgEl, { objectPosition: '50% 0%' });
            tl.to(
              imgEl,
              {
                objectPosition: '50% 35%',
                ease: 'none',
                duration: 0.95,
              },
              0.05
            );
          }
        });
      });

      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(timer);
      if (mm) mm.revert();
    };
  }, [isRTL]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let targetCursorX = cursorX;
    let targetCursorY = cursorY;
    let hasMoved = false;
    let animationFrameId;

    const handleMouseMove = (e) => {
      hasMoved = true;
      targetCursorX = e.clientX;
      targetCursorY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const animateCursor = () => {
      if (!sectionRef.current || window.innerWidth < 768) {
        cursorRef.current?.classList.remove('active');
        animationFrameId = requestAnimationFrame(animateCursor);
        return;
      }

      const sectionRect = sectionRef.current.getBoundingClientRect();
      if (hasMoved && sectionRect.top <= window.innerHeight && sectionRect.bottom >= 0) {
        cursorRef.current?.classList.add('active');
      } else {
        cursorRef.current?.classList.remove('active');
      }

      cursorX += (targetCursorX - cursorX) * 0.15;
      cursorY += (targetCursorY - cursorY) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(calc(${cursorX}px - 50%), calc(${cursorY}px - 50%), 0)`;
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    animateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleMouseEnterImage = () => cursorRef.current?.classList.add('hovered');
  const handleMouseLeaveImage = () => cursorRef.current?.classList.remove('hovered');

  return (
    <ProjectsSection id="projects" ref={sectionRef} style={{ height: sectionHeight }}>
      <div ref={cursorRef} className="custom-projects-cursor" />

      <StickyContainer>
        <HeaderBar>
          <Header>
            <HeaderTitle>
              {t('projects.label')}
              <br />
              {t('projects.title')}
            </HeaderTitle>
          </Header>

          <ScrollHintWrapper>
            <ScrollHintText>{t('projects.scrollHint')}</ScrollHintText>
          </ScrollHintWrapper>
        </HeaderBar>

        <SlidesViewport>
          <ScrollContainer ref={containerRef}>
            {projects.map((project, index) => {
              const translated = Array.isArray(translatedItems) ? translatedItems[index] : null;
              const title = translated?.title || project.title;
              const description = translated?.description || project.description;
              const role = project.category || project.subtitle;
              const primaryLink = translated?.link || project.link;

              return (
                <Slide key={project.id} className="slide" data-index={index}>
                  <ProjectCardFrame
                    onMouseEnter={handleMouseEnterImage}
                    onMouseLeave={handleMouseLeaveImage}
                  >
                    <BrowserBar>
                      <Dot $color="#ff5f56" />
                      <Dot $color="#ffbd2e" />
                      <Dot $color="#27c93f" />
                      <BrowserAddressBar>
                        {project.internalAnchor ? 'nitjsr.ac.in // cse-internship-2026' : primaryLink}
                      </BrowserAddressBar>
                    </BrowserBar>

                    <CardBody>
                      <PreviewPane>
                        <ProjectImageWrapper className="parallax-bg">
                          <Image
                            src={translated?.image || project.image}
                            alt={`${title} project preview`}
                            fill
                            sizes="(max-width: 767px) 94vw, (max-width: 959px) 720px, 550px"
                            style={{ objectFit: 'cover', objectPosition: 'top center' }}
                            priority={index === 0}
                            unoptimized={true}
                          />
                        </ProjectImageWrapper>
                        <PreviewVignette aria-hidden="true" />
                      </PreviewPane>

                      <ProjectInfo $isRTL={isRTL}>
                        <ProjectRole>
                          <RoleIndex>{project.index}</RoleIndex> {role}
                        </ProjectRole>
                        <CardProjectTitle>{title}</CardProjectTitle>
                        <ProjectDescText>{description}</ProjectDescText>

                        <TechRow>
                          {project.tech.map((techName) => (
                            <TechPill key={techName}>{techName}</TechPill>
                          ))}
                        </TechRow>

                        {Array.isArray(project.demoCredentials) && project.demoCredentials.length > 0 && (
                          <QuickAccessBox>
                            <QuickAccessTitle>
                              <FiKey size={11} />
                              Recruiter Quick-Access
                            </QuickAccessTitle>
                            {project.demoCredentials.map((cred) => {
                              const credKey = `${project.id}-${cred.label}`;
                              const isCopied = copiedKey === credKey;
                              return (
                                <CredentialItem key={credKey}>
                                  <CredentialText>
                                    <strong>{cred.label}:</strong> {cred.email} / {cred.password}
                                  </CredentialText>
                                  <CopyCredButton
                                    type="button"
                                    $copied={isCopied}
                                    aria-label={`Copy ${cred.label} credentials`}
                                    onClick={() =>
                                      handleCopyCredential(credKey, `${cred.email} / ${cred.password}`)
                                    }
                                  >
                                    {isCopied ? <FiCheck size={11} /> : <FiCopy size={11} />}
                                    {isCopied ? 'Copied' : 'Copy'}
                                  </CopyCredButton>
                                </CredentialItem>
                              );
                            })}
                          </QuickAccessBox>
                        )}

                        <ActionsRow>
                          {project.internalAnchor ? (
                            <PrimaryLink
                              href={project.internalAnchor}
                              onClick={(e) => {
                                e.preventDefault();
                                document
                                  .querySelector(project.internalAnchor)
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }}
                            >
                              <FiShield size={14} />
                              {t('projects.viewDetails')}
                            </PrimaryLink>
                          ) : (
                            <PrimaryLink
                              href={primaryLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FiExternalLink size={14} />
                              {t('projects.viewProject')}
                              <FiArrowUpRight size={14} />
                            </PrimaryLink>
                          )}

                          {project.adminLink && (
                            <SecondaryLink
                              href={project.adminLink}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {t('projects.viewAdmin')}
                              <FiArrowUpRight size={13} />
                            </SecondaryLink>
                          )}

                          <ActionButton
                            type="button"
                            onClick={() => setActiveCaseStudy(project)}
                          >
                            <FiLayers size={14} />
                            {t('projects.viewArchitecture') || 'Architecture'}
                          </ActionButton>

                          {project.github && (
                            <SecondaryLink
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FiGithub size={14} />
                              {t('projects.viewGithub')}
                            </SecondaryLink>
                          )}

                          {project.docsLink && (
                            <SecondaryLink
                              href={project.docsLink}
                              {...(project.docsLink.startsWith('#')
                                ? {}
                                : { target: '_blank', rel: 'noopener noreferrer' })}
                            >
                              <FiGithub size={14} />
                              {t('projects.viewDocs') || 'GitHub / Docs'}
                            </SecondaryLink>
                          )}
                        </ActionsRow>
                      </ProjectInfo>
                    </CardBody>
                  </ProjectCardFrame>
                </Slide>
              );
            })}
          </ScrollContainer>
        </SlidesViewport>

        <ProgressBarWrapper>
          <ProgressBar ref={progressBarRef} />
        </ProgressBarWrapper>
      </StickyContainer>

      <ProjectCaseStudyModal
        project={activeCaseStudy}
        isOpen={Boolean(activeCaseStudy)}
        onClose={() => setActiveCaseStudy(null)}
      />
    </ProjectsSection>
  );
}
