'use client';
import { useState, useEffect } from 'react';
import styled from 'styled-components';
import SectionWrapper from '@/components/SectionWrapper';
import { useLanguage } from '@/context/LanguageContext';
import { profile } from '@/data/profile';
import { FiAward, FiBookOpen, FiEye, FiFileText, FiX, FiCheckCircle } from 'react-icons/fi';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1.15fr 0.85fr;
    align-items: stretch;
  }
`;

const GlassCard = styled.article`
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 1.25rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 1.75rem;
    gap: 1.25rem;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    padding: 2rem;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    box-shadow: ${({ theme }) => theme.colors.shadowLg};
    transform: translateY(-2px);
  }
`;

const OrgTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  align-self: flex-start;
  padding: 0.35rem 0.85rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.accent}18;
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const RoleTitle = styled.h3`
  font-size: clamp(1.4rem, 2.5vw, 1.85rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
  padding: 1rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr 1fr;
  }
`;

const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

const MetaLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const MetaValue = styled.span`
  font-size: 0.88rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const SummaryText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0;
`;

const BulletList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

const BulletItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.55;

  svg {
    flex-shrink: 0;
    margin-top: 0.25rem;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const EduCard = styled.div`
  margin-top: auto;
  padding: 1.25rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.gradientSubtle};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

const EduHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.accent};
`;

const EduTitle = styled.h4`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const EduSub = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

const EduMeta = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CertPreviewBtn = styled.button`
  position: relative;
  width: 100%;
  flex: 1;
  min-height: 220px;
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: #ffffff;
  padding: 0.75rem;
  cursor: zoom-in;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, border-color 0.3s ease;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    min-height: 300px;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
  }

  img {
    max-height: 360px;
    width: auto;
    height: auto;
    aspect-ratio: 707 / 1024;
    object-fit: contain;
  }
`;

const PreviewBadge = styled.span`
  position: absolute;
  bottom: 0.85rem;
  right: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(10, 10, 26, 0.85);
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const ActionsRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: row;
    flex-wrap: wrap;
  }
`;

const PrimaryBtn = styled.button`
  flex: 1;
  min-width: 150px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.78rem 1.2rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 600;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px ${({ theme }) => theme.colors.accentGlow};
  }
`;

const SecondaryLink = styled.a`
  flex: 1;
  min-width: 150px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.78rem 1.2rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.85rem;
  font-weight: 600;
  transition: border-color 0.25s ease, color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
`;

const ModalCard = styled.div`
  width: 100%;
  max-width: 820px;
  max-height: 92vh;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.colors.shadowLg};
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const ModalTitle = styled.h4`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const CloseBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const ModalBody = styled.div`
  padding: 1.25rem;
  overflow: auto;
  background: ${({ theme }) => theme.colors.bgSecondary};
  display: flex;
  justify-content: center;

  img {
    max-height: 70vh;
    width: auto;
    border-radius: ${({ theme }) => theme.radii.md};
    background: #ffffff;
  }
`;

const ModalFooter = styled.div`
  padding: 0.9rem 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  justify-content: flex-end;
`;

export default function Experience() {
  const { t } = useLanguage();
  const [isCertOpen, setIsCertOpen] = useState(false);
  const exp = profile.experience[0];
  const bullets = Array.isArray(t('experience.bullets')) ? t('experience.bullets') : exp.highlights;

  useEffect(() => {
    const handleOpenCert = () => setIsCertOpen(true);
    window.addEventListener('open-nit-certificate', handleOpenCert);
    return () => window.removeEventListener('open-nit-certificate', handleOpenCert);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsCertOpen(false);
    };
    if (isCertOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCertOpen]);

  return (
    <SectionWrapper
      id="experience"
      label={t('experience.label')}
      title={t('experience.title')}
      description={t('experience.description')}
    >
      <Grid>
        <GlassCard>
          <OrgTag>
            <FiAward size={14} />
            <span>{t('experience.orgLabel')}</span>
          </OrgTag>

          <RoleTitle>{t('experience.roleTitle')}</RoleTitle>

          <MetaGrid>
            <MetaItem>
              <MetaLabel>{t('experience.topicLabel')}</MetaLabel>
              <MetaValue>{t('experience.topic')}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>{t('experience.supervisorLabel')}</MetaLabel>
              <MetaValue>{t('experience.supervisor')}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Duration</MetaLabel>
              <MetaValue>{t('experience.duration')}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>{t('experience.refLabel')}</MetaLabel>
              <MetaValue>{t('experience.refNo')}</MetaValue>
            </MetaItem>
          </MetaGrid>

          <SummaryText>{t('experience.summary')}</SummaryText>

          <BulletList>
            {bullets.map((item, idx) => (
              <BulletItem key={idx}>
                <FiCheckCircle size={15} />
                <span>{item}</span>
              </BulletItem>
            ))}
          </BulletList>

          <EduCard>
            <EduHeader>
              <FiBookOpen size={14} />
              <span>{t('experience.eduBadge')}</span>
            </EduHeader>
            <EduTitle>{t('experience.eduTitle')}</EduTitle>
            <EduSub>{t('experience.eduSchool')}</EduSub>
            <EduMeta>
              {t('experience.eduDuration')} • {t('experience.eduScore')}
            </EduMeta>
          </EduCard>
        </GlassCard>

        <GlassCard>
          <CertPreviewBtn
            type="button"
            onClick={() => setIsCertOpen(true)}
            aria-label={t('experience.viewCert')}
          >
            <img
              src={exp.certificateImage}
              alt="Internship completion certificate issued by NIT Jamshedpur to Raju Kumar"
              width={707}
              height={1024}
              loading="lazy"
              decoding="async"
            />
            <PreviewBadge>
              <FiEye size={13} />
              <span>{t('experience.viewCert')}</span>
            </PreviewBadge>
          </CertPreviewBtn>

          <ActionsRow>
            <PrimaryBtn type="button" onClick={() => setIsCertOpen(true)}>
              <FiEye size={15} />
              <span>{t('experience.viewCert')}</span>
            </PrimaryBtn>
            <SecondaryLink
              href={exp.certificatePdf}
              download={exp.certificateDownloadName}
            >
              <FiFileText size={15} />
              <span>{t('experience.downloadPdf')}</span>
            </SecondaryLink>
          </ActionsRow>
        </GlassCard>
      </Grid>

      {isCertOpen && (
        <ModalBackdrop
          role="dialog"
          aria-modal="true"
          aria-label="NIT Jamshedpur Internship Certificate"
          onClick={() => setIsCertOpen(false)}
        >
          <ModalCard onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>NIT Jamshedpur — Internship Completion Certificate</ModalTitle>
              <CloseBtn
                type="button"
                onClick={() => setIsCertOpen(false)}
                aria-label={t('experience.closeModal')}
              >
                <FiX size={18} />
              </CloseBtn>
            </ModalHeader>
            <ModalBody>
              <img
                src={exp.certificateImage}
                alt="Full-size NIT Jamshedpur internship certificate for Raju Kumar"
                width={707}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </ModalBody>
            <ModalFooter>
              <SecondaryLink
                style={{ flex: 'unset' }}
                href={exp.certificatePdf}
                download={exp.certificateDownloadName}
              >
                <FiFileText size={15} />
                <span>{t('experience.downloadPdf')}</span>
              </SecondaryLink>
            </ModalFooter>
          </ModalCard>
        </ModalBackdrop>
      )}
    </SectionWrapper>
  );
}
