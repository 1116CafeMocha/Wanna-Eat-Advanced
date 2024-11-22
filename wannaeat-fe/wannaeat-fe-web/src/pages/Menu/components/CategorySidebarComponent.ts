import theme from "@/styles/theme";
import styled from "styled-components";

export const SidebarContainer = styled.div`
  width: 30%;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  max-height: 400px;
`;

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

export const CategoryItemsContainer = styled.div`
  overflow-y: auto;
  flex-grow: 1;
  max-height: 300px;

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
  padding: 0.5rem;
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 24px; // 아이콘 크기 조정
    height: 24px;
  }

  &:hover img {
    opacity: 0.8; // 호버 시 아이콘 투명도 변화
  }
`;

export const NewCategoryInput = styled.input`
  padding: 0.5rem;
  margin-right: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex-grow: 1;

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
  padding: 0.4rem 0.7rem;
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
  padding: 0.4rem 0.7rem;
  background-color: ${theme.color.gray};
  color: black;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: ${theme.color.disabled};
  }
`;
