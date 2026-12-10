'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { projects } from '@/data/projects';
import { FiArrowUpRight, FiGithub, FiShield, FiExternalLink } from 'react-icons/fi';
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
    @media (pointer: coarse) {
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
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  direction: ltr;
  background-color: ${({ theme }) => theme.colors.bg};
`;

const Header = styled.header`
  position: absolute;
  top: 5.5rem;
  left: 2rem;
  z-index: 50;
  mix-blend-mode: difference;
  pointer-events: none;

  @media (min-width: 768px) {
    top: 6.5rem;
    left: 3rem;
  }
`;

const HeaderTitle = styled.h2`
  font-family: var(--font-anton), 'Anton', ${({ theme }) => theme.fonts.heading};
  letter-spacing: 0.08em;
  font-size: 1.25rem;
  line-height: 1.15;
  text-transform: uppercase;
  color: white;

  @media (min-width: 768px) {
    font-size: 1.65rem;
  }
`;

const ScrollHintWrapper = styled.div`
  position: absolute;
  top: 5.5rem;
  right: 2rem;
  z-index: 50;
  mix-blend-mode: difference;
  pointer-events: none;

  @media (min-width: 768px) {
    top: 6.5rem;
    right: 3rem;
  }
`;

const ScrollHintText = styled.p`
  color: white;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 400;
`;

const ProgressBarWrapper = styled.div`
  position: absolute;
  bottom: 1.75rem;
  left: 2rem;
  right: 2rem;
  height: 2px;
  background-color: ${({ theme }) => theme.colors.border};
  z-index: 50;
  pointer-events: none;

  @media (min-width: 768px) {
    bottom: 2.5rem;
    left: 3rem;
    right: 3rem;
  }
`;

const ProgressBar = styled.div`
  height: 100%;
  background: ${({ theme }) => theme.colors.gradient};
  transform-origin: left;
  transform: scaleX(0);
  will-change: transform;
`;

const ScrollContainer = styled.div`
  display: flex;
  height: 100%;
  width: max-content;
  will-change: transform;
  direction: ltr;
`;

const Slide = styled.article`
  width: 115vw;
  @media (max-width: 768px) {
    width: 140vw;
  }
  height: 100vh;
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.bg};
`;

const TitleParallaxOutline = styled.h3`
  position: absolute;
  z-index: 0;
  font-size: 20vw;
  font-family: var(--font-anton), 'Anton', ${({ theme }) => theme.fonts.heading};
  text-transform: uppercase;
  line-height: 0.88;
  text-align: center;
  pointer-events: none;
  user-select: none;
  color: transparent;
  -webkit-text-stroke: 1px
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.14)'};

  @media (min-width: 768px) {
    font-size: 13vw;
  }
`;

const TitleParallaxSolid = styled.h3`
  position: absolute;
  z-index: 20;
  color: white;
  font-size: 20vw;
  font-family: var(--font-anton), 'Anton', ${({ theme }) => theme.fonts.heading};
  text-transform: uppercase;
  line-height: 0.88;
  text-align: center;
  pointer-events: none;
  user-select: none;
  mix-blend-mode: difference;
  opacity: 0.88;

  @media (min-width: 768px) {
    font-size: 13vw;
  }
`;

const ProjectCardFrame = styled.div`
  width: 84vw;
  max-width: 780px;
  height: 64vh;
  background-color: ${({ theme }) => theme.colors.surface};
  overflow: hidden;
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.colors.shadowLg};
  border: 1px solid ${({ theme }) => theme.colors.border};

  @media (min-width: 768px) {
    width: 50vw;
    height: 70vh;
  }
`;

const BrowserBar = styled.div`
  height: 2.15rem;
  background-color: ${({ theme }) => (theme.name === 'dark' ? '#1e1e2e' : '#e5e7eb')};
  display: flex;
  align-items: center;
  padding: 0 1rem;
  gap: 0.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
`;

const Dot = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${(props) => props.$color};
`;

const BrowserAddressBar = styled.div`
  flex: 1;
  height: 1.3rem;
  background-color: ${({ theme }) => (theme.name === 'dark' ? '#121220' : '#f9fafb')};
  border-radius: 6px;
  margin-left: 0.75rem;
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

const ImageInnerContainer = styled.div`
  flex: 1;
  position: relative;
  overflow: hidden;
  width: 100%;
`;

const GradientOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) =>
    theme.name === 'dark'
      ? 'linear-gradient(to top, rgba(10,10,26,0.96) 0%, rgba(10,10,26,0.72) 45%, rgba(10,10,26,0.18) 100%)'
      : 'linear-gradient(to top, rgba(250,250,250,0.97) 0%, rgba(250,250,250,0.78) 45%, rgba(250,250,250,0.12) 100%)'};
  z-index: 10;
  transition: opacity 0.5s ease;
  opacity: 0.92;
  pointer-events: none;

  ${ProjectCardFrame}:hover & {
    opacity: 0.98;
  }
`;

const ProjectImageWrapper = styled.div`
  position: absolute;
  inset: 0;
  will-change: transform;
  transition: transform 0.7s ease;
  transform: scale(1);

  img {
    object-position: top center;
  }

  ${ProjectCardFrame}:hover & {
    transform: scale(1.04);
  }
`;

const ProjectInfo = styled.div`
  position: absolute;
  bottom: 1.25rem;
  left: 1.25rem;
  right: 1.25rem;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  direction: inherit;

  @media (min-width: 768px) {
    bottom: 2rem;
    left: 2rem;
    right: 2rem;
  }
`;

const ProjectRole = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-weight: 700;
  margin: 0;

  @media (min-width: 768px) {
    font-size: 0.8rem;
  }
`;

const RoleIndex = styled.span`
  font-weight: 700;
  margin-right: 0.5rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CardProjectTitle = styled.h4`
  font-size: clamp(1.35rem, 2.4vw, 2rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const ProjectDescText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.85rem;
  line-height: 1.55;
  max-width: 38rem;
  margin: 0;

  @media (min-width: 768px) {
    font-size: 0.92rem;
  }
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

const TechPill = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  padding: 0.22rem 0.55rem;
  border-radius: 6px;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(26,26,46,0.06)'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.25rem;
`;

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 1.05rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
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
  gap: 0.4rem;
  padding: 0.55rem 1rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  transition: border-color 0.25s ease, color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export default function Projects() {
  const { t, isRTL } = useLanguage();
  const translatedItems = t('projects.items') || [];

  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const cursorRef = useRef(null);

  const [sectionHeight, setSectionHeight] = useState('340vh');

  useEffect(() => {
    const updateHeight = () => {
      const totalHeight = projects.length * window.innerWidth + window.innerHeight * 0.85;
      setSectionHeight(`${totalHeight}px`);
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx;
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        const winWidth = window.innerWidth;
        const isMobile = winWidth <= 768;
        const slideWidth = isMobile ? winWidth * 1.4 : winWidth * 1.15;
        const totalScrollDistance = (projects.length - 1) * slideWidth;
        const targetX = -totalScrollDistance;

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
            x: targetX,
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
                objectPosition: '50% 45%',
                ease: 'none',
                duration: 0.95,
              },
              0.05
            );
          }

          const titles = slide.querySelectorAll('.title-parallax');
          titles.forEach((title) => {
            tl.to(
              title,
              {
                x: '-5%',
                ease: 'none',
                duration: 0.95,
              },
              0.05
            );
          });
        });
      }, sectionRef);

      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(timer);
      if (ctx) ctx.revert();
    };
  }, [isRTL]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let targetCursorX = cursorX;
    let targetCursorY = cursorY;
    let animationFrameId;

    const handleMouseMove = (e) => {
      targetCursorX = e.clientX;
      targetCursorY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const animateCursor = () => {
      if (!sectionRef.current) {
        animationFrameId = requestAnimationFrame(animateCursor);
        return;
      }

      const sectionRect = sectionRef.current.getBoundingClientRect();
      if (sectionRect.top <= window.innerHeight && sectionRect.bottom >= 0) {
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

        <ProgressBarWrapper>
          <ProgressBar ref={progressBarRef} />
        </ProgressBarWrapper>

        <ScrollContainer ref={containerRef}>
          {projects.map((project, index) => {
            const translated = Array.isArray(translatedItems) ? translatedItems[index] : null;
            const title = translated?.title || project.title;
            const description = translated?.description || project.description;
            const role = project.category || project.subtitle;
            const primaryLink = translated?.link || project.link;

            return (
              <Slide key={project.id} className="slide" data-index={index}>
                <TitleParallaxOutline className="title-parallax">
                  {title.split(' ').map((word, i, arr) => (
                    <span key={i}>
                      {word}
                      {i !== arr.length - 1 && <br />}
                    </span>
                  ))}
                </TitleParallaxOutline>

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
                  <ImageInnerContainer>
                    <GradientOverlay />
                    <ProjectImageWrapper className="parallax-bg">
                      <Image
                        src={translated?.image || project.image}
                        alt={`${title} project preview`}
                        fill
                        sizes="(max-width: 768px) 84vw, 50vw"
                        style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        priority={index === 0}
                        unoptimized={true}
                      />
                    </ProjectImageWrapper>
                    <ProjectInfo>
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
                      </ActionsRow>
                    </ProjectInfo>
                  </ImageInnerContainer>
                </ProjectCardFrame>

                <TitleParallaxSolid className="title-parallax">
                  {title.split(' ').map((word, i, arr) => (
                    <span key={i}>
                      {word}
                      {i !== arr.length - 1 && <br />}
                    </span>
                  ))}
                </TitleParallaxSolid>
              </Slide>
            );
          })}
        </ScrollContainer>
      </StickyContainer>
    </ProjectsSection>
  );
}
