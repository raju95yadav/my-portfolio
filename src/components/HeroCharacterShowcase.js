'use client';

import { useEffect } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { heroSkillBadges } from '@/data/skills';

const ARC_ROWS_TOP = ['5%', '22%', '39%', '56%', '73%', '88%'];
const ARC_DESKTOP_OFFSETS = ['16%', '7%', '2%', '2%', '7%', '16%'];
const ARC_MOBILE_OFFSETS = ['24px', '12px', '8px', '8px', '12px', '24px'];

const ShowcaseStage = styled.div`
  position: relative;
  width: 100%;
  max-width: 470px;
  height: 550px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  perspective: 1000px;

  @media (max-width: 1023px) {
    max-width: 420px;
    height: 490px;
  }

  @media (max-width: 639px) {
    max-width: 330px;
    height: 355px;
  }
`;

const AmbientSpotlight = styled.div`
  position: absolute;
  inset: -8%;
  border-radius: 9999px;
  background: radial-gradient(
    circle at center,
    rgba(20, 184, 166, 0.18) 0%,
    rgba(14, 165, 233, 0.08) 45%,
    transparent 70%
  );
  pointer-events: none;
  z-index: 1;
`;

const AvatarCutoutImg = styled.img`
  max-height: 540px;
  width: auto;
  height: auto;
  object-fit: contain;
  position: relative;
  z-index: 10;
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
  background: transparent;
  border: none;
  box-shadow: none;
  -webkit-mask-image: radial-gradient(ellipse 68% 72% at 50% 48%, black 42%, transparent 64%);
  mask-image: radial-gradient(ellipse 68% 72% at 50% 48%, black 42%, transparent 64%);

  @media (max-width: 1023px) {
    max-height: 480px;
  }

  @media (max-width: 639px) {
    max-height: 340px;
  }
`;

const FloorShadow = styled(motion.div)`
  width: 12rem;
  height: 1.5rem;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(0, 0, 0, 0.6)' : 'rgba(15, 23, 42, 0.22)'};
  filter: blur(24px);
  border-radius: 9999px;
  margin-top: -1rem;
  position: relative;
  z-index: 5;
  pointer-events: none;

  @media (max-width: 639px) {
    width: 9rem;
    height: 1.25rem;
    margin-top: -0.75rem;
  }
`;

const OrbAnchor = styled.div`
  position: absolute;
  z-index: 20;
  top: ${({ $top }) => $top};
  ${({ $side, $desktopOffset }) =>
    $side === 'left' ? `left: ${$desktopOffset};` : `right: ${$desktopOffset};`}
  pointer-events: auto;

  &:hover,
  &:focus-within {
    z-index: 40;
  }

  @media (max-width: 639px) {
    ${({ $side, $mobileOffset }) =>
      $side === 'left' ? `left: ${$mobileOffset};` : `right: ${$mobileOffset};`}
  }
`;

const TooltipPill = styled.span`
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  padding: 0.28rem 0.65rem;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(45, 212, 191, 0.45);
  color: #f8fafc;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 50;
`;

const OrbTrigger = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  outline: none;

  &:hover ${TooltipPill},
  &:focus-visible ${TooltipPill} {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
`;

const OrbButton = styled(motion.div)`
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 20px rgba(20, 184, 166, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({ $color }) => $color};
  font-size: 1.25rem;

  @media (min-width: 768px) {
    width: 3rem;
    height: 3rem;
    font-size: 1.35rem;
  }

  @media (max-width: 639px) {
    width: 2.25rem;
    height: 2.25rem;
    font-size: 1rem;
  }
`;

export default function HeroCharacterShowcase({
  heroRef,
  isMobile,
  reducedMotion,
  isRTL,
  onReady,
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const avatarParallaxX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const avatarParallaxY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const orbXNear = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const orbYNear = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const orbXMid = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const orbYMid = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const orbXFar = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const orbYFar = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => {
    const heroEl = heroRef?.current;
    if (!heroEl || isMobile || reducedMotion) return;

    const handleMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    heroEl.addEventListener('mousemove', handleMove, { passive: true });
    heroEl.addEventListener('mouseleave', handleLeave);

    return () => {
      heroEl.removeEventListener('mousemove', handleMove);
      heroEl.removeEventListener('mouseleave', handleLeave);
    };
  }, [heroRef, isMobile, reducedMotion, mouseX, mouseY]);

  return (
    <ShowcaseStage>
      <AmbientSpotlight aria-hidden="true" />

      {heroSkillBadges.map((badge) => {
        const IconComponent = badge.icon;
        const visualSide = isRTL
          ? badge.side === 'left'
            ? 'right'
            : 'left'
          : badge.side;
        const parallaxX =
          badge.depth >= 1.4 ? orbXFar : badge.depth >= 1.2 ? orbXMid : orbXNear;
        const parallaxY =
          badge.depth >= 1.4 ? orbYFar : badge.depth >= 1.2 ? orbYMid : orbYNear;

        return (
          <OrbAnchor
            key={`orbit-${badge.name}`}
            className="orbital-badge"
            $top={ARC_ROWS_TOP[badge.slot]}
            $side={visualSide}
            $desktopOffset={ARC_DESKTOP_OFFSETS[badge.slot]}
            $mobileOffset={ARC_MOBILE_OFFSETS[badge.slot]}
          >
            <motion.div
              style={
                isMobile || reducedMotion
                  ? undefined
                  : { x: parallaxX, y: parallaxY }
              }
            >
              <motion.div
                animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
                transition={
                  reducedMotion
                    ? undefined
                    : {
                        duration: badge.bobDuration,
                        delay: badge.bobDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                }
              >
                <OrbTrigger tabIndex={0} aria-label={badge.name}>
                  <OrbButton
                    $color={badge.color}
                    whileHover={
                      reducedMotion
                        ? undefined
                        : {
                            scale: 1.2,
                            borderColor: 'rgba(45, 212, 191, 0.6)',
                          }
                    }
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  >
                    <IconComponent aria-hidden="true" />
                  </OrbButton>
                  <TooltipPill role="tooltip">{badge.name}</TooltipPill>
                </OrbTrigger>
              </motion.div>
            </motion.div>
          </OrbAnchor>
        );
      })}

      <motion.div
        style={
          isMobile || reducedMotion
            ? {
                position: 'relative',
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: 'transparent',
                border: 'none',
                boxShadow: 'none',
              }
            : {
                position: 'relative',
                zIndex: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: 'transparent',
                border: 'none',
                boxShadow: 'none',
                transformPerspective: 1000,
                transformStyle: 'preserve-3d',
                rotateX,
                rotateY,
                x: avatarParallaxX,
                y: avatarParallaxY,
              }
        }
      >
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { y: [0, -8, 0], scale: [1, 1.015, 1] }
          }
          transition={
            reducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            display: 'flex',
            justifyContent: 'center',
            transformStyle: 'preserve-3d',
            background: 'transparent',
            border: 'none',
            boxShadow: 'none',
          }}
        >
          <AvatarCutoutImg
            src="/avatar-3d.png"
            alt="Raju Kumar 3D Character"
            width={528}
            height={420}
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </motion.div>

        <FloorShadow
          aria-hidden="true"
          animate={
            reducedMotion
              ? undefined
              : { scale: [1, 0.92, 1], opacity: [0.6, 0.42, 0.6] }
          }
          transition={
            reducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </motion.div>
    </ShowcaseStage>
  );
}
