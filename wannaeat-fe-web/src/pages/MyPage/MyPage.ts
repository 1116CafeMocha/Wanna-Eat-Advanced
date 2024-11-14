import theme from "@/styles/theme";
import styled from "styled-components";

export const MyPageContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const MyPageTopTitle = styled.p`
  font-weight; bold;
  font-size: ${theme.fontSize.px27};
  `;

export const MyPageTopTitleContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-items: center;
  > * {
    margin: 0.5rem;
  }
`;
export const EditIcon = styled.img`
  width: 30px;
  height: 30px;
`;
export const InputContainer = styled.div`
  position: relative;
  width: 300px;
  margin-top: 20px;

  &:focus-within label {
    color: ${theme.color.primary}; /* Change to desired color */
    display: inline-block;
  }
`;

export const InputLabel = styled.label`
  position: absolute;
  top: -10px;
  left: 10px;
  background-color: #fff;
  padding: 0 5px;
  font-size: 0.8rem;
  color: #9e9e9e;
`;

export const InputField = styled.input`
  z-index: 0;
  width: 100%;
  padding: 10px 0 10px 15px; /* Add padding-right to avoid overlap */
  font-size: 16px;
  border: 3px solid #c0c0c0; /* Light gray color for border */
  border-radius: 5px; /* Rounded corners */
  color: #9e9e9e; /* Placeholder color */
  height: 25px;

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

export const DuplicateCheckButton = styled.button<{
  showButton: boolean;
  focus: boolean;
  isEmpty: boolean;
}>`
  display: ${({ focus, isEmpty, showButton }) => {
    if (showButton) return "none";
    if (focus || !isEmpty) return "inline-block";
    else return "none";
  }};

  background: none;
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  color: ${theme.color.primary};
  border-radius: 5px;
  cursor: pointer;
  height: 80%;
  z-index: 1;
`;

export const EditConfirmButton = styled.button`
  padding: 5px;
  background: ${theme.color.primary};
  color: white;
  border-radius: 5px;
  border: none;
  margin: 5px;
  padding: 5px;
  width: 50px;
  height: 30px;
`;
export const EditCancelButton = styled.button`
  padding: 5px;
  background: ${theme.color.disabled};
  color: white;
  border-radius: 5px;
  border: none;
  margin: 5px;
  padding: 5px;
  width: 50px;
  height: 30px;
`;
