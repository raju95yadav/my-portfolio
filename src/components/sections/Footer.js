'use client';
import styled, { keyframes } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';
import { profile } from '@/data/profile';
import { FaGithub } from 'react-icons/fa';
import { FiMail, FiFileText } from 'react-icons/fi';

const pulse = keyframes`0%,100%{transform:scale(1);opacity:1}50%{transform:scale(0.9);opacity:0.5}`;
const gradientShift = keyframes`
  0%,100%{background-position:0% 50%}
  50%{background-position:100% 50%}
`;

const FooterSection = styled.footer`
  position: relative;
  overflow: hidden;
  background: transparent;
`;

const CtaArea = styled.div`
  position: relative;
  overflow: hidden;
  padding: 5.5rem 2rem 4.5rem;
  text-align: center;
  background: ${({ theme }) =>
    `linear-gradient(180deg, transparent 0%, ${theme.colors.accent}08 60%, ${theme.colors.accent}12 100%)`};
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 640px) {
    padding: 3.5rem 1.25rem 3rem;
  }
`;

const BigBlob = styled.div`
  position: absolute;
  width: 700px;
  height: 700px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  filter: blur(160px);
  opacity: 0.06;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
`;

const CtaEyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1.5rem;
  padding: 5px 14px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.accent}40;
  background: ${({ theme }) => theme.colors.accent}0D;
`;

const PulseDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  animation: ${pulse} 2s ease-in-out infinite;
`;

const CtaTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.6rem, 6.5vw, 5.5rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  margin-bottom: 1.25rem;
`;

const CtaLine1 = styled.div`
  color: ${({ theme }) => theme.colors.text};
`;

const CtaLine2 = styled.div`
  background: ${({ theme }) => theme.colors.gradient};
  background-size: 200% 200%;
  animation: ${gradientShift} 4s ease infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const CtaSub = styled.p`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 480px;
  margin: 0 auto 2.25rem;
  line-height: 1.75;
`;

const CtaButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const CtaBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2.1rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.colors.gradient};
  background-size: 200% 200%;
  animation: ${gradientShift} 4s ease infinite;
  color: #fff;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 40px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const CtaBtnOutline = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(10px);
  color: ${({ theme }) => theme.colors.text};
  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-3px);
    box-shadow: 0 8px 25px ${({ theme }) => theme.colors.accentGlow};
  }
`;

export default function Footer() {
  const { t } = useLanguage();

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <FooterSection>
      <CtaArea>
        <BigBlob />
        <CtaEyebrow>
          <PulseDot /> {t('contact.availableStatus')}
        </CtaEyebrow>
        <CtaTitle>
          <CtaLine1>{t('footer.ctaLine1')}</CtaLine1>
          <CtaLine2>{t('footer.ctaLine2')}</CtaLine2>
        </CtaTitle>
        <CtaSub>{t('footer.ctaSub')}</CtaSub>
        <CtaButtons>
          <CtaBtn
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleClick('contact');
            }}
          >
            <FiMail /> {t('nav.letsTalk')}
          </CtaBtn>
          <CtaBtnOutline href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FiFileText /> {t('nav.resume')}
          </CtaBtnOutline>
          <CtaBtnOutline href={profile.socials.github} target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </CtaBtnOutline>
        </CtaButtons>
      </CtaArea>
    </FooterSection>
  );
}
