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
  max-width: 100%;
  overflow: hidden;
  direction: ltr;
  background-color: ${({ theme }) => theme.colors.bg};
  display: flex;
  flex-direction: column;
  padding-top: 4.5rem;
  padding-bottom: 1.25rem;

  @media (min-width: 768px) {
    padding-top: 5.25rem;
    padding-bottom: 1.75rem;
  }
`;

const HeaderBar = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 1.25rem 0.65rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  z-index: 30;
  flex-shrink: 0;
  pointer-events: none;

  @media (min-width: 640px) {
    padding: 0 2rem 0.75rem;
  }
`;

const Header = styled.header`
  min-width: 0;
`;

const HeaderTitle = styled.h2`
  font-family: var(--font-anton), 'Anton', ${({ theme }) => theme.fonts.heading};
  letter-spacing: 0.08em;
  font-size: clamp(1.15rem, 3vw, 1.7rem);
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
  position: relative;
  height: 2px;
  width: calc(100% - 2.5rem);
  max-width: 1136px;
  margin: 0.75rem auto 0;
  background-color: ${({ theme }) => theme.colors.border};
  z-index: 30;
  pointer-events: none;
  flex-shrink: 0;

  @media (min-width: 640px) {
    width: calc(100% - 4rem);
    margin: 1rem auto 0;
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
  flex: 1;
  min-height: 0;
  width: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
`;

const ScrollContainer = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  width: max-content;
  will-change: transform;
  direction: ltr;
`;

const Slide = styled.article`
  width: 100vw;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  overflow: hidden;
  padding: 0.25rem 1rem;
  background-color: ${({ theme }) => theme.colors.bg};

  @media (min-width: 640px) {
    padding: 0.5rem 2rem;
  }
`;

const TitleParallaxWatermark = styled.h3`
  position: relative;
  z-index: 1;
  font-size: clamp(2.5rem, 10vw, 8rem);
  font-family: var(--font-anton), 'Anton', ${({ theme }) => theme.fonts.heading};
  text-transform: uppercase;
  line-height: 0.9;
  letter-spacing: 0.03em;
  text-align: center;
  pointer-events: none;
  user-select: none;
  max-width: 100%;
  margin: 0 0 -1rem;
  color: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(26, 26, 46, 0.06)'};
  -webkit-text-stroke: 1px
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(255, 255, 255, 0.16)' : 'rgba(26, 26, 46, 0.14)'};

  @media (min-width: 640px) {
    margin-bottom: -1.65rem;
  }

  @media (min-width: 1024px) {
    margin-bottom: -2.25rem;
  }
`;

const ProjectCardFrame = styled.div`
  width: 100%;
  max-width: 780px;
  max-height: calc(100% - 2rem);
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
    max-width: 720px;
  }

  @media (min-width: 1025px) {
    max-width: 820px;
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
  min-height: 0;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
`;

const GradientOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) =>
    theme.name === 'dark'
      ? 'linear-gradient(to top, rgba(10,10,26,0.94) 0%, rgba(10,10,26,0.68) 45%, rgba(10,10,26,0.14) 100%)'
      : 'linear-gradient(to top, rgba(250,250,250,0.96) 0%, rgba(250,250,250,0.74) 45%, rgba(250,250,250,0.12) 100%)'};
  z-index: 10;
  transition: opacity 0.5s ease;
  opacity: 0.9;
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
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: auto;
  padding: 5.5rem 1.25rem 1.25rem;
  background: ${({ theme }) =>
    theme.name === 'dark'
      ? 'linear-gradient(to top, rgba(10,10,26,0.98) 0%, rgba(10,10,26,0.88) 72%, rgba(10,10,26,0) 100%)'
      : 'linear-gradient(to top, rgba(250,250,250,0.98) 0%, rgba(250,250,250,0.9) 72%, rgba(250,250,250,0) 100%)'};
  direction: ${({ $isRTL }) => ($isRTL ? 'rtl' : 'ltr')};

  @media (min-width: 640px) {
    padding: 8rem 2rem 2rem;
    gap: 0.7rem;
  }

  @media (min-width: 1024px) {
    padding: 9.5rem 2rem 2rem;
  }
`;

const ProjectRole = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(0.68rem, 1.5vw, 0.8rem);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 700;
  margin: 0;
`;

const RoleIndex = styled.span`
  font-weight: 700;
  margin-right: 0.5rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CardProjectTitle = styled.h4`
  font-size: clamp(1.3rem, 2.8vw, 2rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  line-height: 1.15;
`;

const ProjectDescText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: clamp(0.82rem, 1.4vw, 0.94rem);
  line-height: 1.55;
  max-width: 38rem;
  margin: 0;
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const TechPill = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(26,26,46,0.06)'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

const ActionsRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 0.35rem;
  width: 100%;

  @media (min-width: 640px) {
    flex-direction: row;
    flex-wrap: wrap;
    width: auto;
  }
`;

const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.7rem 1.25rem;
  min-height: 42px;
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

  @media (min-width: 640px) {
    padding: 0.6rem 1.15rem;
  }
`;

const SecondaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.7rem 1.15rem;
  min-height: 42px;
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

  @media (min-width: 640px) {
    padding: 0.6rem 1.05rem;
  }
`;

export default function Projects() {
  const { t, isRTL } = useLanguage();
  const translatedItems = t('projects.items') || [];

  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const cursorRef = useRef(null);

  const [sectionHeight, setSectionHeight] = useState('300vh');

  useEffect(() => {
    const updateHeight = () => {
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

    let ctx;
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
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
                x: '-4%',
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
                  <TitleParallaxWatermark className="title-parallax" aria-hidden="true">
                    {title}
                  </TitleParallaxWatermark>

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
                          sizes="(max-width: 768px) 92vw, 820px"
                          style={{ objectFit: 'cover', objectPosition: 'top center' }}
                          priority={index === 0}
                          unoptimized={true}
                        />
                      </ProjectImageWrapper>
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
                </Slide>
              );
            })}
          </ScrollContainer>
        </SlidesViewport>

        <ProgressBarWrapper>
          <ProgressBar ref={progressBarRef} />
        </ProgressBarWrapper>
      </StickyContainer>
    </ProjectsSection>
  );
}
