import theme from "@/styles/theme";
import styled from "styled-components";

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

export const EditInput = styled.input`
  flex: 1;
  padding: 4px 8px;
  margin-right: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;

  ::placeholder {
    color: #c0c0c0;
  }

  &:focus::placeholder {
    opacity: 0;
  }

  &:focus {
    border: 3px solid ${theme.color.primary};
    outline: none;
  }
`;

export const ConfirmButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.2rem 0.3rem;
  background-color: ${theme.color.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 0.5rem;

  &:hover {
    background-color: ${theme.color.secondary};
  }
`;

export const CancelButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.2rem 0.3rem;
  background-color: ${theme.color.gray};
  color: black;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: ${theme.color.disabled};
  }
`;
