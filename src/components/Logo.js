'use client';
import styled from 'styled-components';

const SvgIcon = styled.svg`
  width: ${({ $width }) => $width || '44px'};
  height: auto;
  transition: transform 0.3s ease;

  path,
  rect {
    fill: ${({ theme, $color }) => $color || theme.colors.text};
    transition: fill 0.3s ease;
  }

  .rk-accent {
    fill: ${({ theme }) => theme.colors.accent};
  }
`;

export default function Logo({ width, className, color }) {
  return (
    <SvgIcon
      className={className}
      $width={width}
      $color={color}
      viewBox="0 0 128 84"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Raju Kumar RK Monogram"
    >
      {/* Geometric R */}
      <path d="M10 10 H46 C58.5 10 66 17.5 66 28.5 C66 37.5 60.5 44 51.5 46.2 L67 74 H52.5 L38.5 48 H23 V74 H10 V10 Z M23 21.5 V37 H44 C50 37 53.5 33.8 53.5 29.2 C53.5 24.6 50 21.5 44 21.5 H23 Z" />
      {/* Geometric K */}
      <path d="M74 10 H87 V37.5 L110.5 10 H126 L101 40.5 L127 74 H111 L92 49.2 L87 55 V74 H74 V10 Z" />
      {/* Minimal Emerald Accent Dot */}
      <rect className="rk-accent" x="112" y="10" width="12" height="12" rx="3" />
    </SvgIcon>
  );
}
