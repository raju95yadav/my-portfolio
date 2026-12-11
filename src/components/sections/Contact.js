'use client';
import { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useLanguage } from '@/context/LanguageContext';
import { profile } from '@/data/profile';
import GitHubActivityCard from '@/components/GitHubActivityCard';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiCalendar, FiArrowUpRight, FiMail, FiLoader } from 'react-icons/fi';

const NoiseOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
  opacity: 0.4;
`;

const GridBg = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.accent}08 1px, transparent 1px),
    linear-gradient(${({ $isRTL }) => ($isRTL ? '-90deg' : '90deg')}, ${({ theme }) => theme.colors.accent}08 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
`;

const orbDrift = keyframes`
  from { transform: translate(0, 0); }
  to { transform: translate(30px, 20px); }
`;

const Orb = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
  animation: ${orbDrift} 12s ease-in-out infinite alternate;
`;

const Orb1 = styled(Orb)`
  width: 500px;
  height: 500px;
  background: rgba(16, 185, 129, 0.12);
  top: -100px;
  right: -100px;
`;

const Orb2 = styled(Orb)`
  width: 400px;
  height: 400px;
  background: rgba(14, 165, 233, 0.09);
  bottom: -80px;
  left: -80px;
  animation-delay: -6s;
`;

const Orb3 = styled(Orb)`
  width: 300px;
  height: 300px;
  background: rgba(99, 102, 241, 0.08);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -3s;
`;

const ContactSection = styled.section`
  position: relative;
  overflow-y: visible;
  overflow-x: clip;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.bg};
`;

const ContactContainer = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 80px 40px;

  @media (max-width: 1024px) {
    padding: 72px 24px;
  }

  @media (max-width: 640px) {
    padding: 56px 16px;
  }
`;

const SectionEyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '20px')});
  transition: opacity 0.6s ease, transform 0.6s ease;
`;

const EyebrowLine = styled.div`
  width: 32px;
  height: 1px;
  background: ${({ theme }) => theme.colors.accent};
`;

const EyebrowText = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.25rem, 7.5vw, 5.5rem);
  font-weight: 800;
  line-height: 0.96;
  letter-spacing: -0.03em;
  margin-bottom: 16px;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '24px')});
  transition: opacity 0.6s ease 0.08s, transform 0.6s ease 0.08s;
`;

const TitleLine1 = styled.div`
  color: ${({ theme }) => theme.colors.text};
`;

const TitleLine2 = styled.div`
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.colors.border};
  color: transparent;
  ${({ $accent, theme }) =>
    $accent &&
    `
    background: ${theme.colors.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    -webkit-text-stroke: 0;
  `}
`;

const SectionSub = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 40px;
  letter-spacing: 0.02em;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '24px')});
  transition: opacity 0.6s ease 0.16s, transform 0.6s ease 0.16s;
`;

const ContactLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: start;

  @media (min-width: 960px) {
    grid-template-columns: 1fr 1.35fr;
    gap: 48px;
  }
`;

const LeftPanel = styled.div`
  min-width: 0;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '24px')});
  transition: opacity 0.65s ease 0.22s, transform 0.65s ease 0.22s;
`;

const pulseGreen = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.6); }
  50% { box-shadow: 0 0 0 6px rgba(16,185,129,0); }
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: #10b981;
  margin-bottom: 28px;
`;

const StatusDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  animation: ${pulseGreen} 2s ease-in-out infinite;
`;

const ContactInfoCards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
`;

const InfoCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent}44;
    transform: translateX(${({ $isRTL }) => ($isRTL ? '-4px' : '4px')});
  }
`;

const InfoCardIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 16px;
  background: ${({ $color }) => `${$color}25`};
  color: ${({ $color }) => $color};
`;

const InfoCardContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const InfoCardLabel = styled.div`
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 3px;
`;

const InfoCardValue = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
`;

const CopyHint = styled.span`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  opacity: 0.7;
  transition: opacity 0.2s;
  ${InfoCard}:hover & {
    opacity: 1;
  }
`;

const MailtoPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(52, 211, 153, 0.3);
  text-decoration: none;
  flex-shrink: 0;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: rgba(16, 185, 129, 0.22);
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const CalendlyCta = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  padding: 15px 18px;
  margin-bottom: 28px;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  text-decoration: none;
  box-shadow: 0 12px 28px ${({ theme }) => theme.colors.accentGlow};
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const CalendlyLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

const CalendlyIconBox = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const CalendlyTitle = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.25;
`;

const CalendlySub = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  opacity: 0.9;
  margin-top: 2px;
`;

const SocialsLabel = styled.div`
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 14px;
`;

const SocialsRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const SocialBtn = styled.a`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 18px;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 12px;
    background: ${({ theme }) => theme.colors.gradient};
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover {
    color: white;
    border-color: transparent;
    transform: translateY(-3px);
    &::after {
      opacity: 1;
    }
  }

  svg {
    position: relative;
    z-index: 1;
  }
`;

const FormPanel = styled.form`
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 24px;
  padding: 36px;
  position: relative;
  overflow: hidden;
  min-width: 0;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '24px')});
  transition: opacity 0.65s ease 0.3s, transform 0.65s ease 0.3s;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: ${({ theme }) => theme.colors.gradient};
    opacity: 0.6;
  }

  @media (max-width: 480px) {
    padding: 20px;
    border-radius: 18px;
  }
`;

const FormHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

const FormTitle = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const FormCounter = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-variant-numeric: tabular-nums;
`;

const ChipsRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
`;

const Chip = styled.button`
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.border)};
  font-size: 11px;
  font-family: ${({ theme }) => theme.fonts.mono};
  color: ${({ theme, $active }) => ($active ? theme.colors.text : theme.colors.textMuted)};
  background: ${({ theme, $active }) => ($active ? `${theme.colors.accent}20` : 'transparent')};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.accent}15;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 14px;
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  ${({ $full }) => $full && 'grid-column: 1 / -1;'}
`;

const FieldLabel = styled.label`
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 0 2px;
`;

const FieldInput = styled.input`
  background: ${({ theme }) => theme.colors.inputBg || theme.colors.bg};
  border: 1px solid ${({ $error, theme }) => ($error ? '#ef4444' : theme.colors.border)};
  border-radius: 12px;
  padding: 13px 15px;
  font-family: inherit;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  transition: all 0.2s ease;
  width: 100%;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
    opacity: 0.55;
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.accent}0A;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.accent}15;
  }
`;

const FieldTextarea = styled.textarea`
  background: ${({ theme }) => theme.colors.inputBg || theme.colors.bg};
  border: 1px solid ${({ $error, theme }) => ($error ? '#ef4444' : theme.colors.border)};
  border-radius: 12px;
  padding: 13px 15px;
  font-family: inherit;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  transition: all 0.2s ease;
  width: 100%;
  resize: vertical;
  min-height: 120px;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
    opacity: 0.55;
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.accent}0A;
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.accent}15;
  }
`;

const CharCount = styled.div`
  font-size: 10px;
  color: ${({ $count, theme }) =>
    $count > 480 ? '#ef4444' : $count > 400 ? '#f59e0b' : theme.colors.textMuted};
  text-align: ${({ $isRTL }) => ($isRTL ? 'left' : 'right')};
  margin-top: 4px;
`;

const gradientShift = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 15px;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: white;
  position: relative;
  overflow: hidden;
  transition: transform 0.2s ease;
  background: ${({ theme }) => theme.colors.gradient};
  background-size: 200% 200%;
  animation: ${gradientShift} 4s ease infinite;

  &:hover {
    transform: translateY(-2px);
  }
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const SubmitBtnInner = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  svg {
    width: 18px;
    height: 18px;
  }
`;

const FormFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
`;

const FormFootnote = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  display: flex;
  align-items: center;
  gap: 6px;
  svg {
    width: 11px;
    opacity: 0.6;
  }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const SpinnerIcon = styled(FiLoader)`
  animation: ${spin} 0.9s linear infinite;
`;

const scaleIn = keyframes`
  from { transform: scale(0.85); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

const SuccessOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.colors.bgSecondary};
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  z-index: 10;
  padding: 24px;
  text-align: center;
  animation: ${scaleIn} 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
`;

const SuccessIcon = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #10b981;
`;

const SuccessTitle = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 22px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const SuccessSub = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 280px;
  line-height: 1.6;
`;

const ErrorOverlay = styled(SuccessOverlay)``;

const ErrorIcon = styled(SuccessIcon)`
  background: rgba(239, 68, 68, 0.12);
  border-color: rgba(239, 68, 68, 0.35);
  color: #ef4444;
`;

const RetryBtn = styled.button`
  padding: 8px 22px;
  border-radius: 9999px;
  background: rgba(16, 185, 129, 0.14);
  border: 1px solid rgba(16, 185, 129, 0.35);
  color: #10b981;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(16, 185, 129, 0.24);
  }
`;

const ErrorRetryBtn = styled(RetryBtn)`
  background: rgba(239, 68, 68, 0.14);
  border-color: rgba(239, 68, 68, 0.35);
  color: #f87171;

  &:hover {
    background: rgba(239, 68, 68, 0.24);
  }
`;

export default function Contact() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [selectedChip, setSelectedChip] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [successNote, setSuccessNote] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let step = 1;
  if (selectedChip) step = 2;
  if (name && email) step = 3;

  const topics = Array.isArray(t('contact.topics'))
    ? t('contact.topics')
    : ['Full-Stack / Frontend Role', 'Project Collaboration', 'General Inquiry'];

  const openMailtoDraft = (reasonLabel) => {
    const subject = encodeURIComponent(`[Portfolio Inquiry: ${reasonLabel}] from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nOrganization: ${
        organization.trim() || 'Not specified'
      }\nReason: ${reasonLabel}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const newErrors = {};
    if (!name.trim()) newErrors.name = true;
    if (!email.trim()) newErrors.email = true;
    if (!message.trim()) newErrors.message = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTimeout(() => setErrors({}), 2000);
      return;
    }

    const chosenTopic = selectedChip || topics[0] || 'Full-Stack / Frontend Role';
    setStatus('submitting');
    setSuccessNote('');
    setSubmitError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          message: message.trim(),
          topic: chosenTopic,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessNote(t('contact.successSub'));
        setStatus('success');
      } else if (data.code === 'SMTP_NOT_CONFIGURED') {
        openMailtoDraft(chosenTopic);
        setSuccessNote(t('contact.mailtoFallbackSub'));
        setStatus('success');
      } else {
        setSubmitError(data.error || t('contact.errorSub'));
        setStatus('error');
      }
    } catch {
      setSubmitError(t('contact.errorSub'));
      setStatus('error');
    }
  };

  const handleResetSuccess = () => {
    setStatus('idle');
    setSuccessNote('');
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setSelectedChip(null);
  };

  const copyValue = (value, field) => {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <ContactSection id="contact" ref={sectionRef}>
      <NoiseOverlay />
      <GridBg $isRTL={isRTL} />
      <Orb1 />
      <Orb2 />
      <Orb3 />

      <ContactContainer>
        <SectionEyebrow $visible={visible}>
          <EyebrowLine />
          <EyebrowText>{t('contact.eyebrow')}</EyebrowText>
        </SectionEyebrow>

        <SectionTitle $visible={visible}>
          <TitleLine1>{t('contact.title1')}</TitleLine1>
          <TitleLine2 $accent>{t('contact.titleAccent')}</TitleLine2>
          <TitleLine2>{t('contact.title2')}</TitleLine2>
        </SectionTitle>

        <SectionSub $visible={visible}>{t('contact.subtitle')}</SectionSub>

        <GitHubActivityCard username="raju95yadav" visible={visible} />

        <ContactLayout>
          <LeftPanel $visible={visible}>
            <StatusBadge>
              <StatusDot />
              {t('contact.availableStatus')}
            </StatusBadge>

            <ContactInfoCards>
              <InfoCard $clickable onClick={() => copyValue(profile.email, 'email')} $isRTL={isRTL}>
                <InfoCardIcon $color="#10b981">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </InfoCardIcon>
                <InfoCardContent>
                  <InfoCardLabel>{t('contact.email')}</InfoCardLabel>
                  <InfoCardValue>
                    {copiedField === 'email' ? (
                      <span style={{ color: '#10b981' }}>{t('contact.copiedSucc')}</span>
                    ) : (
                      profile.email
                    )}
                    {copiedField !== 'email' && <CopyHint>{t('contact.copyHint')}</CopyHint>}
                    <MailtoPill
                      href={`mailto:${profile.email}`}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Send email directly to ${profile.email}`}
                    >
                      <FiMail size={10} />
                      <span>Mail</span>
                    </MailtoPill>
                  </InfoCardValue>
                </InfoCardContent>
              </InfoCard>

              <InfoCard $clickable onClick={() => copyValue(profile.phone, 'phone')} $isRTL={isRTL}>
                <InfoCardIcon $color="#0ea5e9">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </InfoCardIcon>
                <InfoCardContent>
                  <InfoCardLabel>{t('contact.phone')}</InfoCardLabel>
                  <InfoCardValue>
                    {copiedField === 'phone' ? (
                      <span style={{ color: '#10b981' }}>{t('contact.copiedSucc')}</span>
                    ) : (
                      profile.phone
                    )}
                    {copiedField !== 'phone' && <CopyHint>{t('contact.copyHint')}</CopyHint>}
                  </InfoCardValue>
                </InfoCardContent>
              </InfoCard>

              <InfoCard $isRTL={isRTL}>
                <InfoCardIcon $color="#6366f1">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </InfoCardIcon>
                <InfoCardContent>
                  <InfoCardLabel>{t('contact.location')}</InfoCardLabel>
                  <InfoCardValue>{t('contact.locationValue')}</InfoCardValue>
                </InfoCardContent>
              </InfoCard>
            </ContactInfoCards>

            {/* Replace href with your live Calendly scheduling link */}
            <CalendlyCta
              id="calendly-link"
              href="https://calendly.com/your-username/15min"
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendlyLeft>
                <CalendlyIconBox aria-hidden="true">
                  <FiCalendar size={18} />
                </CalendlyIconBox>
                <div>
                  <CalendlyTitle>Schedule a 15-Min Intro Call</CalendlyTitle>
                  <CalendlySub>Skip the form • Book a quick screening slot</CalendlySub>
                </div>
              </CalendlyLeft>
              <FiArrowUpRight size={18} style={{ flexShrink: 0 }} />
            </CalendlyCta>

            <SocialsLabel>{t('contact.findMeOn')}</SocialsLabel>
            <SocialsRow>
              <SocialBtn
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
              >
                <FaGithub />
              </SocialBtn>
              <SocialBtn
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </SocialBtn>
            </SocialsRow>
          </LeftPanel>

          <FormPanel onSubmit={handleSubmit} $visible={visible}>
            {status === 'success' && (
              <SuccessOverlay role="status" aria-live="polite">
                <SuccessIcon>✓</SuccessIcon>
                <SuccessTitle>{t('contact.successTitle')}</SuccessTitle>
                <SuccessSub>{successNote || t('contact.successSub')}</SuccessSub>
                <RetryBtn type="button" onClick={handleResetSuccess}>
                  Done
                </RetryBtn>
              </SuccessOverlay>
            )}

            {status === 'error' && (
              <ErrorOverlay role="alert">
                <ErrorIcon>✕</ErrorIcon>
                <SuccessTitle>{t('contact.errorTitle')}</SuccessTitle>
                <SuccessSub>{submitError || t('contact.errorSub')}</SuccessSub>
                <ErrorRetryBtn type="button" onClick={() => setStatus('idle')}>
                  {t('contact.tryAgain')}
                </ErrorRetryBtn>
              </ErrorOverlay>
            )}

            <FormHeader>
              <FormTitle>{t('contact.formTitle')}</FormTitle>
              <FormCounter>
                {t('contact.step')} {step} {t('contact.of')} 3
              </FormCounter>
            </FormHeader>

            <ChipsRow>
              {topics.map((topic, i) => (
                <Chip
                  key={i}
                  $active={selectedChip === topic}
                  onClick={() => setSelectedChip(topic)}
                  type="button"
                >
                  {topic}
                </Chip>
              ))}
            </ChipsRow>

            <FormGrid>
              <FieldGroup>
                <FieldLabel>{t('contact.formName')} *</FieldLabel>
                <FieldInput
                  type="text"
                  required
                  placeholder={t('contact.namePlaceholder')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  $error={errors.name}
                />
              </FieldGroup>
              <FieldGroup>
                <FieldLabel>{t('contact.formEmail')} *</FieldLabel>
                <FieldInput
                  type="email"
                  required
                  placeholder={t('contact.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  $error={errors.email}
                />
              </FieldGroup>
              <FieldGroup $full>
                <FieldLabel>Organization</FieldLabel>
                <FieldInput
                  type="text"
                  placeholder="Company, team, or university (optional)"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                />
              </FieldGroup>
              <FieldGroup $full>
                <FieldLabel>{t('contact.formMessage')} *</FieldLabel>
                <FieldTextarea
                  required
                  placeholder={t('contact.msgPlaceholder')}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={500}
                  $error={errors.message}
                />
                <CharCount $count={message.length} $isRTL={isRTL}>
                  {message.length} / 500
                </CharCount>
              </FieldGroup>
            </FormGrid>

            <SubmitBtn type="submit" disabled={status === 'submitting'}>
              <SubmitBtnInner $isRTL={isRTL}>
                {status === 'submitting' ? (
                  <SpinnerIcon aria-hidden="true" />
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                )}
                {status === 'submitting' ? t('contact.sending') : t('contact.send')}
              </SubmitBtnInner>
            </SubmitBtn>

            <FormFooter>
              <FormFootnote>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0110 0v4"></path>
                </svg>
                {t('contact.footnote')}
              </FormFootnote>
            </FormFooter>
          </FormPanel>
        </ContactLayout>
      </ContactContainer>
    </ContactSection>
  );
}
