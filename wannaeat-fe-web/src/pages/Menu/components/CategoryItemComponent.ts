import styled from 'styled-components';

export const CategoryItemContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;  
  margin: 0.5rem 0;       
  border-radius: 4px;     
  background-color: #f9f9f9; 
  cursor: pointer;
  
  &:hover {
    background-color: #f1f1f1; 
  }
`;

// 버튼들을 가로로 나열하는 그룹 컨테이너
export const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem; // 버튼 간 간격 설정
`;

// 아이콘 버튼 스타일
export const IconButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;

  img {
    width: 20px;
    height: 20px;
  }

  &:hover img {
    opacity: 0.8;
  }
`;