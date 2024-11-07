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
  justify-content: space-between; 
  align-items: center;
  margin-bottom: 1rem;
`;

// 스크롤이 적용될 메뉴 아이템 컨테이너
export const ItemsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  max-height: 300px;       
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
  padding: 0.5rem 1rem;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #45a049;
  }
`;
