'use client';
import styled from 'styled-components';

const SvgIcon = styled.svg`
  width: ${({ $width }) => $width || '40px'};
  height: auto;
  transition: transform 0.3s ease;
  
  path {
    fill: ${({ theme, $color }) => $color || theme.colors.text};
    transition: fill 0.3s ease;
  }
`;

export default function Logo({ width, className, color }) {
    return (
        <SvgIcon
            className={className}
            $width={width}
            $color={color}
            viewBox="0 0 1536 1024"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path 
                d="M 300,180 L 180,180 L 180,480 L 110,512 L 180,544 L 180,844 L 300,844 L 300,800 L 224,800 L 224,524 L 150,512 L 224,500 L 224,224 L 300,224 Z M 450,220 L 700,220 L 700,320 L 615,320 L 615,660 C 615,730 580,780 500,780 C 420,780 385,730 385,660 L 485,660 C 485,690 490,700 500,700 C 510,700 515,690 515,660 L 515,320 L 450,320 Z M 770,220 L 970,220 L 1090,780 L 990,780 L 960,600 L 860,600 L 830,780 L 730,780 Z M 910,320 L 880,500 L 940,500 Z M 1236,180 L 1356,180 L 1356,480 L 1426,512 L 1356,544 L 1356,844 L 1236,844 L 1236,800 L 1312,800 L 1312,524 L 1386,512 L 1312,500 L 1312,224 L 1236,224 Z" 
                fillRule="evenodd" 
            />
        </SvgIcon>
    );
}
