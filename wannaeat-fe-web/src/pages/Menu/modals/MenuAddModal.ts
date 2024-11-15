import styled from "styled-components";
import theme from "@/styles/theme";

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const CategoryOption = styled.option`
  outline: none;
  border: 3px solid ${theme.color.primary};
  &:focus {
    border: 3px solid ${theme.color.primary};
    outline: none;
  }
`;
export const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 300px;
  max-width: 90%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border: 1px solid #ddd;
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

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
`;

export const ConfirmButton = styled.button`
  padding: 0.5rem 1rem;
  background-color: ${theme.color.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: ${theme.color.secondary};
  }
`;

export const CancelButton = styled.button`
  padding: 0.5rem 1rem;
  background-color: ${theme.color.gray};
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: ${theme.color.disabled};
  }
`;

export const PlusContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-top: 1rem;

  span {
    margin-right: 0.5rem;
  }
`;

export const PlusIcon = styled.img`
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

export const HiddenFileInput = styled.input`
  display: none;
`;

export const ImagePreview = styled.img`
  width: 150px;
  height: auto;
  margin-right: 1rem;
  border-radius: 4px;
  border: 1px solid #ddd;
  display: block;
`;

// "AI 보정" 버튼 스타일
export const AICorrectionButton = styled.button`
  padding: 0.5rem;
  background-color: ${theme.color.primary};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
  margin-left: 1rem;

  &:hover {
    background-color: ${theme.color.secondary};
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border: 1px solid #ddd;
  border-radius: 4px;
  appearance: none;
  background-color: white;
  font-size: 1rem;
  color: #333;

  &:hover {
    border-color: ${theme.color.primary};
  }
`;
