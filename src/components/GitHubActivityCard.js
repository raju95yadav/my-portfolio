'use client';

import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FaGithub } from 'react-icons/fa';
import { FiStar, FiClock, FiGitCommit, FiExternalLink, FiFolder } from 'react-icons/fi';

const FALLBACK_DATA = {
  publicRepos: 18,
  recentCommitsLabel: 'Active Streak • MERN & Real-Time',
  topLanguages: ['JavaScript', 'React', 'Node.js'],
  repos: [
    {
      id: 'fallback-1',
      name: 'talk-sphere',
      html_url: 'https://github.com/raju95yadav/talk-sphere',
      language: 'JavaScript',
      stargazers_count: 4,
      updated_at: '2026-12-08T10:00:00Z',
    },
    {
      id: 'fallback-2',
      name: 'beauty-glam',
      html_url: 'https://github.com/raju95yadav/beauty-glam',
      language: 'JavaScript',
      stargazers_count: 3,
      updated_at: '2026-12-05T14:30:00Z',
    },
    {
      id: 'fallback-3',
      name: 'portfolio',
      html_url: 'https://github.com/raju95yadav',
      language: 'JavaScript',
      stargazers_count: 2,
      updated_at: '2026-12-10T09:15:00Z',
    },
  ],
};

function formatRelativeTime(isoDate) {
  if (!isoDate) return 'Updated recently';
  const ts = new Date(isoDate).getTime();
  if (Number.isNaN(ts)) return 'Updated recently';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  const days = Math.floor(diffSec / 86400);
  if (days >= 30) {
    const months = Math.floor(days / 30);
    return `Updated ${months} ${months === 1 ? 'month' : 'months'} ago`;
  }
  if (days >= 1) return `Updated ${days} ${days === 1 ? 'day' : 'days'} ago`;
  const hours = Math.floor(diffSec / 3600);
  if (hours >= 1) return `Updated ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  return 'Updated today';
}

const Card = styled.div`
  width: 100%;
  min-width: 0;
  margin-bottom: 40px;
  padding: 20px;
  border-radius: 22px;
  background: ${({ theme }) => theme.colors.bgSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;
  overflow: hidden;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '22px')});
  transition: opacity 0.6s ease 0.18s, transform 0.6s ease 0.18s, border-color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent}44;
  }

  @media (min-width: 640px) {
    padding: 24px 28px;
  }
`;

const TopHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

const IconBox = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(52, 211, 153, 0.28);
  color: ${({ theme }) => theme.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const HandleLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  color: ${({ theme }) => theme.colors.accent};
  display: inline-flex;
  align-items: center;
  gap: 4px;

  &:hover {
    text-decoration: underline;
  }
`;

const StatsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

const StatPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 9999px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  font-weight: 600;
  background: ${({ $accent, theme }) =>
    $accent
      ? 'rgba(16, 185, 129, 0.12)'
      : theme.name === 'dark'
        ? 'rgba(255, 255, 255, 0.05)'
        : 'rgba(15, 23, 42, 0.05)'};
  border: 1px solid
    ${({ $accent, theme }) =>
      $accent ? 'rgba(52, 211, 153, 0.35)' : theme.colors.border};
  color: ${({ $accent, theme }) =>
    $accent ? theme.colors.accent : theme.colors.textSecondary};
`;

const ReposGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-bottom: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const RepoCard = styled.a`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 15px;
  border-radius: 14px;
  min-width: 0;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(10, 15, 28, 0.65)' : theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    transform: translateY(-2px);
  }
`;

const RepoTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
`;

const RepoName = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12.5px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const RepoStar = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  color: #fbbf24;
  flex-shrink: 0;
`;

const RepoMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  color: ${({ theme }) => theme.colors.textMuted};
  flex-wrap: wrap;
`;

const LangTag = styled.span`
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(56, 189, 248, 0.12);
  color: #38bdf8;
  font-weight: 600;
`;

const HeatmapWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
  padding: 12px;
  background: ${({ theme }) =>
    theme.name === 'dark' ? 'rgba(7, 11, 20, 0.85)' : '#ffffff'};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const HeatmapImg = styled.img`
  min-width: 620px;
  width: 100%;
  height: auto;
  display: block;
  opacity: 0.9;
  filter: ${({ theme }) =>
    theme.name === 'dark'
      ? 'invert(0.92) hue-rotate(180deg) brightness(1.06)'
      : 'none'};
`;

export default function GitHubActivityCard({ username = 'raju95yadav', visible = true }) {
  const [activity, setActivity] = useState(FALLBACK_DATA);
  const [heatmapError, setHeatmapError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=20`, {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const userData = await userRes.json();
        const reposData = await reposRes.json();
        const eventsData = eventsRes.ok ? await eventsRes.json() : [];

        const repoList = Array.isArray(reposData) ? reposData.slice(0, 3) : [];
        const langCounts = {};
        if (Array.isArray(reposData)) {
          reposData.forEach((repo) => {
            if (repo.language) {
              langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
            }
          });
        }

        const topLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([lang]) => lang);

        let pushCommits = 0;
        if (Array.isArray(eventsData)) {
          eventsData.forEach((ev) => {
            if (ev.type === 'PushEvent') {
              pushCommits += ev.payload?.size || 1;
            }
          });
        }

        setActivity({
          publicRepos:
            typeof userData.public_repos === 'number'
              ? userData.public_repos
              : FALLBACK_DATA.publicRepos,
          recentCommitsLabel:
            pushCommits > 0
              ? `${pushCommits} Recent Commits • Active`
              : FALLBACK_DATA.recentCommitsLabel,
          topLanguages:
            topLanguages.length > 0 ? topLanguages : FALLBACK_DATA.topLanguages,
          repos: repoList.length > 0 ? repoList : FALLBACK_DATA.repos,
        });
      } catch {
        // Keep graceful fallback data on network/rate-limit errors
      }
    }

    loadGitHub();
    return () => controller.abort();
  }, [username]);

  return (
    <Card $visible={visible} aria-label="Live GitHub Activity">
      <TopHeader>
        <TitleGroup>
          <IconBox aria-hidden="true">
            <FaGithub />
          </IconBox>
          <div>
            <CardTitle>Live GitHub Activity</CardTitle>
            <HandleLink
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>@{username}</span>
              <FiExternalLink size={11} />
            </HandleLink>
          </div>
        </TitleGroup>

        <StatsRow>
          <StatPill>
            <FiFolder size={12} />
            <span>{activity.publicRepos} Public Repos</span>
          </StatPill>
          <StatPill $accent>
            <FiGitCommit size={12} />
            <span>{activity.recentCommitsLabel}</span>
          </StatPill>
          {activity.topLanguages.map((lang) => (
            <StatPill key={lang}>{lang}</StatPill>
          ))}
        </StatsRow>
      </TopHeader>

      <ReposGrid>
        {activity.repos.map((repo) => (
          <RepoCard
            key={repo.id || repo.name}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <RepoTop>
              <RepoName>{repo.name}</RepoName>
              <RepoStar title="Stars">
                <FiStar size={11} />
                <span>{repo.stargazers_count ?? 0}</span>
              </RepoStar>
            </RepoTop>
            <RepoMeta>
              <LangTag>{repo.language || 'JavaScript'}</LangTag>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <FiClock size={10} />
                {formatRelativeTime(repo.pushed_at || repo.updated_at)}
              </span>
            </RepoMeta>
          </RepoCard>
        ))}
      </ReposGrid>

      {!heatmapError && (
        <HeatmapWrap>
          <HeatmapImg
            src={`https://ghchart.rshah.org/${username}`}
            alt={`${username} GitHub contribution heatmap`}
            loading="lazy"
            onError={() => setHeatmapError(true)}
          />
        </HeatmapWrap>
      )}
    </Card>
  );
}
