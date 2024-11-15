import styled, { keyframes } from 'styled-components';

// 애니메이션 정의
const hoverAnimation = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
`;

export const MenuItemContainer = styled.div`
  width: 200px;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  position: relative; /* DeleteButton 위치를 위해 필요 */
`;

export const MenuItemImage = styled.img`
  width: 100%;
  height: 150px;
  background-color: #f0f0f0;
  margin-bottom: 2rem;
`;

export const DeleteButton = styled.button`
  position: absolute;
  top: -5px;
  right: -5px;
  background: transparent;
  border: none;
  cursor: pointer;

  img {
    width: 40px;
    height: 40px;
    transition: transform 0.3s ease-in-out; /* 기본 상태에서 부드러운 전환 */
  }

  &:hover img {
    animation: ${hoverAnimation} 0.6s ease-in-out; /* hover 시 애니메이션 실행 */
  }
`;
