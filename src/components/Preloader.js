'use client';
import { useState, useEffect, useCallback } from 'react';
import styled, { keyframes, useTheme as useStyledTheme } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';

const fadeOut = keyframes`
  to { opacity: 0; visibility: hidden; }
`;

const Wrapper = styled.div`
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.bg};
  animation: ${({ $fadeOut }) => ($fadeOut ? fadeOut : 'none')} 0.55s ease forwards;
  pointer-events: ${({ $gone }) => ($gone ? 'none' : 'all')};
`;

const SvgContainer = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  svg {
    width: 100%;
    height: 100%;
  }

  .flash-overlay {
    fill: ${({ theme }) => theme.colors.bg};
    animation: fadeOutFlash 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards;
    pointer-events: none;
  }

  .animated-content {
    transform-origin: 960px 480px;
    animation: cinematicReveal 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }

  @keyframes fadeOutFlash {
    0% { opacity: 1; }
    70% { opacity: 0; }
    100% { opacity: 0; display: none; }
  }

  @keyframes cinematicReveal {
    0% {
      transform: scale(1.8);
      opacity: 0;
      filter: blur(20px);
    }
    30% { opacity: 1; }
    100% {
      transform: scale(1.2);
      opacity: 1;
      filter: blur(0px);
    }
  }

  @media (max-width: 1024px) {
    @keyframes cinematicReveal {
      0% {
        transform: scale(1.4);
        opacity: 0;
        filter: blur(18px);
      }
      30% { opacity: 1; }
      100% {
        transform: scale(0.95);
        opacity: 1;
        filter: blur(0px);
      }
    }
  }

  @media (max-width: 768px) {
    @keyframes cinematicReveal {
      0% {
        transform: scale(1.0);
        opacity: 0;
        filter: blur(16px);
      }
      30% { opacity: 1; }
      100% {
        transform: scale(0.45);
        opacity: 1;
        filter: blur(0px);
      }
    }
  }

  .line-anim {
    transform-origin: 760px 530px;
    opacity: 0;
    animation: growLine 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    animation-delay: 0.4s;
  }

  .text-slide-anim {
    opacity: 0;
    animation: slideRight 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    animation-delay: 0.65s;
  }

  @keyframes growLine {
    0% { transform: scaleY(0); opacity: 0; }
    100% { transform: scaleY(1); opacity: 1; }
  }

  @keyframes slideRight {
    0% { transform: translateX(-140px); opacity: 0; }
    100% { transform: translateX(0); opacity: 1; }
  }

  .text-name {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 900;
    font-size: 76px;
    fill: ${({ theme }) => theme.colors.text};
  }

  .text-title {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 500;
    font-size: 22px;
    letter-spacing: 12px;
    fill: ${({ theme }) => theme.colors.accent};
  }

  @media (prefers-reduced-motion: reduce) {
    .animated-content,
    .line-anim,
    .text-slide-anim,
    .flash-overlay {
      animation: none;
      opacity: 1;
      filter: none;
    }
    .flash-overlay {
      display: none;
    }
  }
`;

const FallbackLoader = styled.div`
  position: absolute;
  bottom: 40px;
  font-size: ${({ $isRTL, theme }) => ($isRTL ? theme.fontSizes.lg : theme.fontSizes.sm)};
  color: ${({ theme }) => theme.colors.textMuted};
  letter-spacing: ${({ $isRTL }) => ($isRTL ? '1px' : '2px')};
  text-align: center;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  transition: opacity 0.3s ease;
  direction: ${({ $isRTL }) => ($isRTL ? 'rtl' : 'ltr')};
`;

const SkipBtn = styled.button`
  position: absolute;
  bottom: 32px;
  right: 32px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.bgSecondary};
  padding: 0.45rem 0.9rem;
  border-radius: 9999px;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

export default function Preloader() {
  const { t, isRTL, locale } = useLanguage();
  const theme = useStyledTheme();
  const [fadingOut, setFadingOut] = useState(false);
  const [gone, setGone] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  const handleComplete = useCallback(() => {
    setFadingOut((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        setGone(true);
        window.dispatchEvent(new Event('preloader-finished'));
      }, 550);
      return true;
    });
  }, []);

  useEffect(() => {
    const projectImages = [
      '/avatar-3d.png',
      '/images/raju-avatar.jpg',
      '/projects/talk-sphere.png',
      '/projects/glam-beauty.png',
      '/projects/healthcare-blockchain.jpg',
    ];
    projectImages.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    const isBot = /bot|googlebot|crawler|spider|robot|crawling|lighthouse/i.test(navigator.userAgent);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isBot || prefersReduced) {
      setGone(true);
      window.dispatchEvent(new Event('preloader-finished'));
      return;
    }

    const fallbackTimer = setTimeout(() => {
      handleComplete();
    }, 2400);

    const showFallbackTimer = setTimeout(() => {
      setShowFallback(true);
    }, isRTL ? 0 : 1000);

    return () => {
      clearTimeout(fallbackTimer);
      clearTimeout(showFallbackTimer);
    };
  }, [handleComplete, isRTL]);

  if (gone) return null;

  return (
    <Wrapper $fadeOut={fadingOut} $gone={gone} aria-hidden={fadingOut}>
      <SvgContainer>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="bg-gradient" cx="50%" cy="50%" r="70%" fx="50%" fy="50%">
              <stop offset="0%" stopColor={theme.colors.bg} />
              <stop offset="100%" stopColor={theme.colors.bgSecondary} />
            </radialGradient>
            <clipPath id="reveal-mask">
              <rect x="640" y="300" width="1280" height="600" />
            </clipPath>
          </defs>

          <rect width="1920" height="1080" fill="url(#bg-gradient)" />

          <g className="animated-content">
            <svg x="435" y="420" width="270" height="180" viewBox="0 0 128 84">
              <path
                fill={theme.colors.text}
                d="M10 10 H46 C58.5 10 66 17.5 66 28.5 C66 37.5 60.5 44 51.5 46.2 L67 74 H52.5 L38.5 48 H23 V74 H10 V10 Z M23 21.5 V37 H44 C50 37 53.5 33.8 53.5 29.2 C53.5 24.6 50 21.5 44 21.5 H23 Z"
              />
              <path
                fill={theme.colors.text}
                d="M74 10 H87 V37.5 L110.5 10 H126 L101 40.5 L127 74 H111 L92 49.2 L87 55 V74 H74 V10 Z"
              />
              <rect fill={theme.colors.accent} x="112" y="10" width="12" height="12" rx="3" />
            </svg>

            <line
              className="line-anim"
              x1="760"
              y1="435"
              x2="760"
              y2="595"
              stroke={theme.colors.borderHover}
              strokeWidth="3"
            />

            <g clipPath="url(#reveal-mask)">
              <g transform="translate(815, 530)">
                <g className="text-slide-anim" style={{ direction: 'ltr' }}>
                  <text className="text-name" x="0" y="5" textAnchor="start">
                    {locale === 'ar' ? 'راجو كومار' : 'RAJU KUMAR'}
                  </text>
                  <text className="text-title" x="4" y="58" textAnchor="start">
                    {locale === 'ar'
                      ? 'مطور MERN متكامل'
                      : locale === 'fr'
                      ? 'DÉVELOPPEUR MERN'
                      : 'FULL-STACK MERN DEVELOPER'}
                  </text>
                </g>
              </g>
            </g>
          </g>

          <rect className="flash-overlay" width="1920" height="1080" />
        </svg>
      </SvgContainer>
      <FallbackLoader $show={showFallback && !fadingOut} $isRTL={isRTL}>
        {t('preloader.loading')}
      </FallbackLoader>
      <SkipBtn type="button" onClick={handleComplete}>
        Skip →
      </SkipBtn>
    </Wrapper>
  );
}
