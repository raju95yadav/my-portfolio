'use client';
import { useRef, useState } from 'react';
import styled from 'styled-components';
import SectionWrapper from '@/components/SectionWrapper';
import { useLanguage } from '@/context/LanguageContext';
import { skillCategories } from '@/data/skills';
import { FiLayout, FiDatabase, FiTool, FiTerminal, FiCode, FiLayers } from 'react-icons/fi';

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  grid-auto-rows: auto;
  width: 100%;
  max-width: 100%;

  @media (min-width: 768px) and (max-width: 1023px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.5rem;
    grid-auto-rows: minmax(260px, auto);
  }
`;

const BentoCardWrapper = styled.div`
  position: relative;
  overflow: hidden;
  min-width: 0;
  width: 100%;
  max-width: 100%;
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  transition: all 0.3s ease;

  ${({ $spanColsTablet }) =>
    $spanColsTablet === 2 &&
    `
    @media (min-width: 768px) and (max-width: 1023px) {
      grid-column: span 2 / span 2;
    }
  `}

  ${({ $spanColsDesktop }) =>
    $spanColsDesktop &&
    `
    @media (min-width: 1024px) {
      grid-column: span ${$spanColsDesktop} / span ${$spanColsDesktop};
    }
  `}

  ${({ $spanRowsDesktop }) =>
    $spanRowsDesktop === 2 &&
    `
    @media (min-width: 1024px) {
      grid-row: span 2 / span 2;
    }
  `}

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    box-shadow: ${({ theme }) => theme.colors.shadowLg};
  }
`;

const Spotlight = styled.div`
  pointer-events: none;
  position: absolute;
  inset: -1px;
  border-radius: ${({ theme }) => theme.radii.xl};
  opacity: 0;
  transition: opacity 0.3s ease;
  background: radial-gradient(
    600px circle at ${({ $x }) => $x}px ${({ $y }) => $y}px,
    ${({ theme }) => theme.colors.accent}26,
    transparent 40%
  );

  ${BentoCardWrapper}:hover & {
    opacity: 1;
  }
`;

const CardContent = styled.div`
  position: relative;
  z-index: 10;
  height: 100%;
  width: 100%;
  min-width: 0;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  @media (min-width: 640px) {
    padding: 1.5rem;
    gap: 1.35rem;
  }

  @media (min-width: 1024px) {
    padding: 1.75rem;
    gap: 1.5rem;
  }

  @media (min-width: 1200px) {
    padding: 2rem;
  }

  ${({ $flexRowFrom }) =>
    $flexRowFrom === 'md'
      ? `
    @media (min-width: 768px) {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  `
      : $flexRowFrom === 'lg'
        ? `
    @media (min-width: 1024px) {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  `
        : ''}
`;

const CardTextColumn = styled.div`
  flex: 1 1 0%;
  min-width: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const IconWrapper = styled.div`
  width: 3.25rem;
  height: 3.25rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.gradientSubtle};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  color: ${({ theme }) => theme.colors.accent};
  transition: transform 0.5s ease;
  z-index: 20;
  flex-shrink: 0;

  ${BentoCardWrapper}:hover & {
    transform: scale(1.1);
  }

  svg {
    width: 1.4rem;
    height: 1.4rem;
  }
`;

const CardTitle = styled.h3`
  font-size: clamp(1.2rem, 2.2vw, 1.5rem);
  font-weight: bold;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.65rem;
  z-index: 20;
  overflow-wrap: break-word;
`;

const CardDesc = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: clamp(0.875rem, 1.1vw, 0.94rem);
  line-height: 1.6;
  margin-bottom: 1.25rem;
  z-index: 20;
  overflow-wrap: break-word;
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: auto;
  z-index: 20;
  width: 100%;
  min-width: 0;

  @media (min-width: 640px) {
    gap: 0.5rem;
  }
`;

const TechTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.68rem;
  max-width: 100%;
  min-width: 0;
  white-space: normal;
  overflow-wrap: break-word;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 500;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: border-color 0.25s ease, transform 0.25s ease, color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent}66;
    color: ${({ theme }) => theme.colors.text};
    transform: translateY(-2px);
  }
`;

const FrontendGraphic = styled.div`
  display: none;
  pointer-events: none;
  perspective: 1000px;
  flex-shrink: 0;

  @media (min-width: 640px) {
    display: block;
    width: 100%;
    max-width: 240px;
    height: 185px;
    margin: 0 auto;
  }

  @media (min-width: 768px) {
    width: 215px;
    height: 180px;
    margin: 0;
  }

  @media (min-width: 1024px) {
    width: 205px;
    height: 180px;
  }

  @media (min-width: 1200px) {
    width: 265px;
    height: 215px;
  }

  .perspective-container {
    width: 100%;
    height: 100%;
    position: relative;
    transition: transform 0.7s ease-out;
    transform-style: preserve-3d;
  }

  ${BentoCardWrapper}:hover .perspective-container {
    transform: rotateX(12deg) rotateY(-16deg) scale(1.03);
  }

  [dir='rtl'] ${BentoCardWrapper}:hover .perspective-container {
    transform: rotateX(12deg) rotateY(16deg) scale(1.03);
  }
`;

const BackendGraphic = styled.div`
  flex-grow: 1;
  position: relative;
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
`;

const ApiSnippetCard = styled.div`
  width: 100%;
  min-width: 0;
  border-radius: 0.85rem;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(10, 15, 28, 0.85)' : 'rgba(15, 23, 42, 0.94)'};
  border: 1px solid rgba(52, 211, 153, 0.22);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
  overflow: hidden;
  transition: border-color 0.3s ease;

  ${BentoCardWrapper}:hover & {
    border-color: rgba(52, 211, 153, 0.45);
  }
`;

const ApiSnippetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.85rem;
  background: rgba(15, 23, 42, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  color: #cbd5e1;
  min-width: 0;
`;

const ApiEndpoint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ApiStatusBadge = styled.span`
  padding: 0.14rem 0.5rem;
  border-radius: 9999px;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(52, 211, 153, 0.35);
  color: #34d399;
  font-size: 0.65rem;
  font-weight: 700;
  flex-shrink: 0;
`;

const ApiSnippetPre = styled.pre`
  margin: 0;
  padding: 0.8rem 0.9rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(0.68rem, 0.95vw, 0.76rem);
  line-height: 1.55;
  color: #e2e8f0;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;

  .key {
    color: #38bdf8;
  }
  .str {
    color: #34d399;
  }
  .punct {
    color: #64748b;
  }
`;

const UIGraphic = styled.div`
  display: none;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-shrink: 0;

  @media (min-width: 640px) {
    display: flex;
    padding: 0.25rem 0;
  }

  @media (min-width: 1024px) {
    padding-left: 0.5rem;
  }

  [dir='rtl'] & {
    @media (min-width: 1024px) {
      padding-left: 0;
      padding-right: 0.5rem;
    }
  }

  .circle-container {
    width: 8.5rem;
    height: 8.5rem;
    background: rgba(30, 41, 59, 0.3);
    border-radius: 50%;
    border: 1px solid rgba(51, 65, 85, 0.5);
    position: relative;
    animation: spin 20s linear infinite;
    transition: border-color 0.5s ease;

    @media (min-width: 1024px) {
      width: 9.25rem;
      height: 9.25rem;
    }

    @media (min-width: 1200px) {
      width: 11rem;
      height: 11rem;
    }
  }

  ${BentoCardWrapper}:hover .circle-container {
    border-color: rgba(16, 185, 129, 0.4);
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const BentoCard = ({ children, spanColsTablet, spanColsDesktop, spanRowsDesktop, flexRowFrom }) => {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <BentoCardWrapper
      ref={cardRef}
      onMouseMove={handleMouseMove}
      $spanColsTablet={spanColsTablet}
      $spanColsDesktop={spanColsDesktop}
      $spanRowsDesktop={spanRowsDesktop}
    >
      <Spotlight $x={mousePosition.x} $y={mousePosition.y} />
      <CardContent $flexRowFrom={flexRowFrom}>{children}</CardContent>
    </BentoCardWrapper>
  );
};

export default function Skills() {
  const { t } = useLanguage();
  const frontendSkills = skillCategories.find((c) => c.key === 'frontend')?.skills || [];
  const backendSkills = skillCategories.find((c) => c.key === 'backend')?.skills || [];
  const toolsSkills = skillCategories.find((c) => c.key === 'tools')?.skills || [];

  return (
    <SectionWrapper
      id="skills"
      label={t('skills.label')}
      title={t('skills.title')}
      description={t('skills.description')}
    >
      <BentoGrid>
        {/* 1. Frontend & Real-Time (Tablet: span 2, Desktop: col-span-7) */}
        <BentoCard spanColsTablet={2} spanColsDesktop={7} flexRowFrom="md">
          <CardTextColumn>
            <IconWrapper>
              <FiLayout />
            </IconWrapper>
            <CardTitle>{t('skills.frontend')}</CardTitle>
            <CardDesc>{t('skills.frontendDesc')}</CardDesc>
            <TechTags>
              {frontendSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <TechTag key={skill.name}>
                    {Icon && <Icon size={13} style={{ color: skill.color === '#FFFFFF' ? 'currentColor' : skill.color }} />}
                    {skill.name}
                  </TechTag>
                );
              })}
            </TechTags>
          </CardTextColumn>

          <FrontendGraphic>
            <div className="perspective-container">
              <div
                style={{
                  position: 'absolute',
                  inset: '1.5rem 0.75rem',
                  background: 'rgba(30,30,40,0.8)',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '1rem',
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transform: 'translateZ(-40px)',
                }}
              >
                <div
                  style={{
                    height: '1.4rem',
                    background: 'rgba(20,20,30,1)',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 0.65rem',
                    gap: '0.35rem',
                  }}
                >
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4b5563' }} />
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4b5563' }} />
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4b5563' }} />
                </div>
                <div style={{ padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', opacity: 0.5 }}>
                  <div style={{ height: '0.65rem', width: '75%', background: '#374151', borderRadius: '0.375rem' }} />
                  <div style={{ height: '0.65rem', width: '50%', background: '#374151', borderRadius: '0.375rem' }} />
                </div>
              </div>

              <div
                style={{
                  position: 'absolute',
                  inset: '0.35rem',
                  background: 'rgba(16,185,129,0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  borderRadius: '1rem',
                  boxShadow: '0 0 32px rgba(16,185,129,0.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transform: 'translateZ(30px)',
                }}
              >
                <div
                  style={{
                    height: '1.4rem',
                    background: 'rgba(15,35,30,0.65)',
                    borderBottom: '1px solid rgba(16,185,129,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 0.65rem',
                    gap: '0.35rem',
                  }}
                >
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981' }} />
                </div>
                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div
                      style={{
                        width: '1.75rem',
                        height: '1.75rem',
                        borderRadius: '50%',
                        background: 'rgba(16,185,129,0.2)',
                        border: '1px solid rgba(16,185,129,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <FiCode size={13} color="#34D399" />
                    </div>
                    <div style={{ height: '0.65rem', width: '5rem', background: 'rgba(16,185,129,0.25)', borderRadius: '0.375rem' }} />
                  </div>
                  <div
                    style={{
                      flex: 1,
                      width: '100%',
                      background: 'rgba(15,23,42,0.5)',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(16,185,129,0.12)',
                      padding: '0.65rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    <div style={{ height: '0.45rem', width: '100%', background: 'rgba(16,185,129,0.25)', borderRadius: '9999px' }} />
                    <div style={{ height: '0.45rem', width: '80%', background: 'rgba(14,165,233,0.25)', borderRadius: '9999px' }} />
                    <div style={{ height: '0.45rem', width: '66%', background: 'rgba(99,102,241,0.25)', borderRadius: '9999px' }} />
                  </div>
                </div>
              </div>
            </div>
          </FrontendGraphic>
        </BentoCard>

        {/* 2. Backend, DB & Languages (Tablet: span 1, Desktop: col-span-5 row-span-2) */}
        <BentoCard spanColsTablet={1} spanColsDesktop={5} spanRowsDesktop={2}>
          <CardTextColumn style={{ flex: '0 0 auto' }}>
            <IconWrapper>
              <FiDatabase />
            </IconWrapper>
            <CardTitle>{t('skills.backend')}</CardTitle>
            <CardDesc style={{ marginBottom: 0 }}>{t('skills.backendDesc')}</CardDesc>
          </CardTextColumn>

          <BackendGraphic>
            <ApiSnippetCard>
              <ApiSnippetHeader>
                <ApiEndpoint>
                  <FiTerminal size={13} color="#34D399" style={{ flexShrink: 0 }} />
                  <span>GET /api/v1/auth/session</span>
                </ApiEndpoint>
                <ApiStatusBadge>200 OK</ApiStatusBadge>
              </ApiSnippetHeader>
              <ApiSnippetPre>
                <span className="punct">{'{'}</span>
                {'\n  '}
                <span className="key">&quot;auth&quot;</span>
                <span className="punct">: </span>
                <span className="str">&quot;JWT + RBAC Verified&quot;</span>
                <span className="punct">,</span>
                {'\n  '}
                <span className="key">&quot;database&quot;</span>
                <span className="punct">: </span>
                <span className="str">&quot;MongoDB Aggregation&quot;</span>
                <span className="punct">,</span>
                {'\n  '}
                <span className="key">&quot;runtime&quot;</span>
                <span className="punct">: </span>
                <span className="str">&quot;Node.js / Express&quot;</span>
                {'\n'}
                <span className="punct">{'}'}</span>
              </ApiSnippetPre>
            </ApiSnippetCard>
          </BackendGraphic>

          <TechTags>
            {backendSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <TechTag key={skill.name}>
                  {Icon && <Icon size={13} style={{ color: skill.color === '#FFFFFF' ? 'currentColor' : skill.color }} />}
                  {skill.name}
                </TechTag>
              );
            })}
          </TechTags>
        </BentoCard>

        {/* 3. Tools & Integrations (Tablet: span 1, Desktop: col-span-7) */}
        <BentoCard spanColsTablet={1} spanColsDesktop={7} flexRowFrom="lg">
          <CardTextColumn>
            <IconWrapper>
              <FiTool />
            </IconWrapper>
            <CardTitle>{t('skills.tools')}</CardTitle>
            <CardDesc>{t('skills.toolsDesc')}</CardDesc>
            <TechTags>
              {toolsSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <TechTag key={skill.name}>
                    {Icon && <Icon size={13} style={{ color: skill.color === '#FFFFFF' ? 'currentColor' : skill.color }} />}
                    {skill.name}
                  </TechTag>
                );
              })}
            </TechTags>
          </CardTextColumn>

          <UIGraphic>
            <div className="circle-container">
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '1.85rem',
                  height: '1.85rem',
                  borderRadius: '50%',
                  background: 'rgba(14,165,233,0.2)',
                  border: '1px solid rgba(14,165,233,0.5)',
                  backdropFilter: 'blur(4px)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '25%',
                  right: '-0.45rem',
                  width: '1.4rem',
                  height: '1.4rem',
                  borderRadius: '50%',
                  background: 'rgba(99,102,241,0.2)',
                  border: '1px solid rgba(99,102,241,0.5)',
                  backdropFilter: 'blur(4px)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '25%',
                  left: '-0.45rem',
                  width: '2.2rem',
                  height: '2.2rem',
                  borderRadius: '50%',
                  background: 'rgba(16,185,129,0.2)',
                  border: '1px solid rgba(16,185,129,0.5)',
                  backdropFilter: 'blur(4px)',
                }}
              />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#64748b' }}>
                <FiLayers size={34} />
              </div>
            </div>
          </UIGraphic>
        </BentoCard>
      </BentoGrid>
    </SectionWrapper>
  );
}
