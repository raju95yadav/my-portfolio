'use client';
import Link from 'next/link';
import styled from 'styled-components';

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  background: ${({ theme }) => theme.colors.bg};
  color: ${({ theme }) => theme.colors.text};
`;

const Code = styled.h1`
  font-size: clamp(4rem, 12vw, 8rem);
  font-weight: 900;
  background: ${({ theme }) => theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  margin-bottom: 1rem;
`;

const Msg = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.05rem;
  margin-bottom: 2rem;
`;

const HomeLink = styled(Link)`
  padding: 0.85rem 2rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background: ${({ theme }) => theme.colors.gradient};
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
`;

export default function NotFound() {
  return (
    <Wrapper>
      <Code>404</Code>
      <Msg>The page you are looking for could not be found.</Msg>
      <HomeLink href="/">Back to Portfolio →</HomeLink>
    </Wrapper>
  );
}
