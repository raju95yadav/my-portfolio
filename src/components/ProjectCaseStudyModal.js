'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';
import {
  FiX,
  FiLayers,
  FiCpu,
  FiCode,
  FiArrowRight,
  FiArrowDown,
  FiAlertTriangle,
  FiCheckCircle,
  FiTerminal,
  FiCopy,
  FiCheck,
} from 'react-icons/fi';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10050;
  background: rgba(5, 9, 18, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  animation: ${fadeIn} 0.2s ease forwards;

  @media (min-width: 640px) {
    padding: 1.5rem;
  }
`;

const ModalDialog = styled.div`
  width: 100%;
  max-width: 820px;
  max-height: 92dvh;
  background: ${({ theme }) =>
    theme.name === 'dark' ? '#0B1120' : theme.colors.surface};
  border: 1px solid
    ${({ theme }) =>
      theme.name === 'dark' ? 'rgba(52, 211, 153, 0.24)' : theme.colors.border};
  border-radius: 20px;
  box-shadow: 0 25px 65px rgba(0, 0, 0, 0.55), 0 0 36px rgba(16, 185, 129, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: ${scaleIn} 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.7)' : theme.colors.bgSecondary};

  @media (min-width: 640px) {
    padding: 1.25rem 1.5rem;
  }
`;

const HeaderMeta = styled.div`
  min-width: 0;
`;

const Eyebrow = styled.span`
  display: inline-block;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 0.25rem;
`;

const ModalTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.2rem, 2.5vw, 1.55rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  line-height: 1.2;
`;

const ModalSubtitle = styled.p`
  font-size: 0.84rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0.25rem 0 0;
`;

const CloseButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  flex-shrink: 0;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(30, 41, 59, 0.7)' : theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
    transform: rotate(90deg);
  }
`;

const TabBar = styled.div`
  display: flex;
  gap: 0.45rem;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  overflow-x: auto;
  flex-shrink: 0;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.45)' : theme.colors.bg};

  @media (min-width: 640px) {
    padding: 0.8rem 1.5rem;
    gap: 0.6rem;
  }
`;

const TabButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.9rem;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.74rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.2s ease;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.accent : theme.colors.border};
  background: ${({ $active, theme }) =>
    $active
      ? theme.name === 'dark'
        ? 'rgba(16, 185, 129, 0.16)'
        : 'rgba(16, 185, 129, 0.12)'
      : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accent : theme.colors.textSecondary};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Body = styled.div`
  padding: 1.25rem;
  overflow-y: auto;
  flex: 1;
  min-height: 0;

  @media (min-width: 640px) {
    padding: 1.5rem;
  }
`;

const SectionHeading = styled.h4`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0 0 1rem;
`;

const ArchitectureFlow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.65rem;

  @media (min-width: 720px) {
    flex-direction: row;
    align-items: center;
    gap: 0.6rem;
  }
`;

const FlowNodeWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  flex: 1;
  min-width: 0;

  @media (min-width: 720px) {
    flex-direction: row;
    gap: 0.6rem;
  }
`;

const FlowNodeCard = styled.div`
  width: 100%;
  flex: 1;
  min-width: 0;
  padding: 1rem 1.05rem;
  border-radius: 14px;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.85)' : theme.colors.bgSecondary};
  border: 1px solid ${({ $accent }) => `${$accent}55`};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const NodeStep = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ $accent }) => $accent};
`;

const NodeTitle = styled.div`
  font-size: 0.96rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.3;
`;

const NodeDetail = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.45;
`;

const FlowArrow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.accent};
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(52, 211, 153, 0.25);

  .arrow-desktop {
    display: none;
  }
  .arrow-mobile {
    display: inline-flex;
  }

  @media (min-width: 720px) {
    .arrow-desktop {
      display: inline-flex;
    }
    .arrow-mobile {
      display: none;
    }
  }
`;

const ChallengeBox = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ChallengeCard = styled.div`
  padding: 1.1rem 1.15rem;
  border-radius: 14px;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(15, 23, 42, 0.75)' : theme.colors.bgSecondary};
  border: 1px solid
    ${({ $variant }) =>
      $variant === 'solution'
        ? 'rgba(52, 211, 153, 0.35)'
        : 'rgba(245, 158, 11, 0.3)'};
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

const ChallengeLabel = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ $variant }) =>
    $variant === 'solution' ? '#34D399' : '#FBBF24'};
`;

const ChallengeTitle = styled.h5`
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 0.75rem;
`;

const ChallengeCopy = styled.p`
  font-size: 0.87rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

const CodeCard = styled.div`
  border-radius: 14px;
  overflow: hidden;
  background: #090e1a;
  border: 1px solid rgba(52, 211, 153, 0.25);
`;

const CodeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  background: #0f172a;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: #cbd5e1;
`;

const CodeSummary = styled.p`
  margin: 0;
  padding: 0.65rem 1rem;
  font-size: 0.78rem;
  color: #94a3b8;
  background: rgba(15, 23, 42, 0.5);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

const CodePre = styled.pre`
  margin: 0;
  padding: 0.9rem 1rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(0.7rem, 1.1vw, 0.78rem);
  line-height: 1.6;
  color: #e2e8f0;
  overflow-x: auto;
  white-space: pre;
`;

const CodeLine = styled.div`
  display: flex;
  gap: 0.85rem;
`;

const LineNum = styled.span`
  color: #475569;
  user-select: none;
  min-width: 1.35rem;
  text-align: right;
`;

const CopyCodeBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #e2e8f0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;

  &:hover {
    border-color: #34d399;
    color: #34d399;
  }
`;

export default function ProjectCaseStudyModal({ project, isOpen, onClose }) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('architecture');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setActiveTab('architecture');
      setCopiedCode(false);
    }
  }, [isOpen, project?.id]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen || !project?.caseStudy) return null;

  const { architectureFlow, challenge, codeHighlight } = project.caseStudy;

  const handleCopyCode = async () => {
    if (!codeHighlight?.lines) return;
    try {
      await navigator.clipboard.writeText(codeHighlight.lines.join('\n'));
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return createPortal(
    <Backdrop
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <ModalDialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-modal-title"
      >
        <Header>
          <HeaderMeta>
            <Eyebrow>
              {project.index} // {project.category}
            </Eyebrow>
            <ModalTitle id="case-study-modal-title">
              {project.title} — Architecture & Engineering Deep Dive
            </ModalTitle>
            <ModalSubtitle>{project.subtitle}</ModalSubtitle>
          </HeaderMeta>

          <CloseButton
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
          >
            <FiX size={18} />
          </CloseButton>
        </Header>

        <TabBar role="tablist" aria-label="Case study sections">
          <TabButton
            type="button"
            role="tab"
            aria-selected={activeTab === 'architecture'}
            $active={activeTab === 'architecture'}
            onClick={() => setActiveTab('architecture')}
          >
            <FiLayers size={14} />
            System Architecture
          </TabButton>
          <TabButton
            type="button"
            role="tab"
            aria-selected={activeTab === 'challenge'}
            $active={activeTab === 'challenge'}
            onClick={() => setActiveTab('challenge')}
          >
            <FiCpu size={14} />
            Hardest Challenge
          </TabButton>
          <TabButton
            type="button"
            role="tab"
            aria-selected={activeTab === 'code'}
            $active={activeTab === 'code'}
            onClick={() => setActiveTab('code')}
          >
            <FiCode size={14} />
            Key API / Schema
          </TabButton>
        </TabBar>

        <Body role="tabpanel">
          {activeTab === 'architecture' && (
            <div>
              <SectionHeading>End-to-End System Data Flow</SectionHeading>
              <ArchitectureFlow>
                {architectureFlow.map((node, idx) => (
                  <FlowNodeWrap key={node.title}>
                    <FlowNodeCard $accent={node.accent}>
                      <NodeStep $accent={node.accent}>
                        Layer 0{idx + 1}
                      </NodeStep>
                      <NodeTitle>{node.title}</NodeTitle>
                      <NodeDetail>{node.detail}</NodeDetail>
                    </FlowNodeCard>
                    {idx < architectureFlow.length - 1 && (
                      <FlowArrow aria-hidden="true">
                        <span className="arrow-desktop">
                          <FiArrowRight size={15} />
                        </span>
                        <span className="arrow-mobile">
                          <FiArrowDown size={15} />
                        </span>
                      </FlowArrow>
                    )}
                  </FlowNodeWrap>
                ))}
              </ArchitectureFlow>
            </div>
          )}

          {activeTab === 'challenge' && (
            <div>
              <SectionHeading>Production Bottleneck & Tradeoffs</SectionHeading>
              <ChallengeTitle>{challenge.title}</ChallengeTitle>
              <ChallengeBox>
                <ChallengeCard $variant="problem">
                  <ChallengeLabel $variant="problem">
                    <FiAlertTriangle size={14} />
                    Engineering Challenge
                  </ChallengeLabel>
                  <ChallengeCopy>{challenge.problem}</ChallengeCopy>
                </ChallengeCard>
                <ChallengeCard $variant="solution">
                  <ChallengeLabel $variant="solution">
                    <FiCheckCircle size={14} />
                    Implemented Solution
                  </ChallengeLabel>
                  <ChallengeCopy>{challenge.solution}</ChallengeCopy>
                </ChallengeCard>
              </ChallengeBox>
            </div>
          )}

          {activeTab === 'code' && (
            <div>
              <SectionHeading>Implementation Highlight</SectionHeading>
              <CodeCard>
                <CodeHeader>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <FiTerminal size={13} color="#34D399" />
                    {codeHighlight.filename}
                  </span>
                  <CopyCodeBtn type="button" onClick={handleCopyCode}>
                    {copiedCode ? <FiCheck size={12} /> : <FiCopy size={12} />}
                    {copiedCode ? 'Copied' : 'Copy'}
                  </CopyCodeBtn>
                </CodeHeader>
                <CodeSummary>{codeHighlight.summary}</CodeSummary>
                <CodePre>
                  {codeHighlight.lines.map((line, i) => (
                    <CodeLine key={`${codeHighlight.filename}-${i}`}>
                      <LineNum>{i + 1}</LineNum>
                      <span>{line || ' '}</span>
                    </CodeLine>
                  ))}
                </CodePre>
              </CodeCard>
            </div>
          )}
        </Body>
      </ModalDialog>
    </Backdrop>,
    document.body
  );
}
