import styled from 'styled-components';

export const MenuListContainer = styled.div`
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  max-height: 400px;
`;

// 제목과 추가 버튼을 배치하는 헤더 컨테이너
export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between; // 제목과 버튼을 양쪽에 배치
  align-items: center;
  margin-bottom: 1rem;
`;

// 스크롤이 적용될 메뉴 아이템 컨테이너
export const ItemsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  max-height: 300px;       // 스크롤 영역의 최대 높이
  overflow-y: auto;      

  // 스크롤바 스타일링
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ccc;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
`;

export const AddButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;

  img {
    width: 24px;  // 아이콘 크기 조정
    height: 24px;
  }

  &:hover img {
    opacity: 0.8; // 호버 시 투명도 변화
  }
`;
