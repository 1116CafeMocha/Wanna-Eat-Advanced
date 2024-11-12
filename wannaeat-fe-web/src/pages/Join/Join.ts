import theme from "@/styles/theme";
import styled from "styled-components";

export const JoinPageContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const JoinLeftContainer = styled.div`
  margin: 10rem;
`;
export const JoinRightContainer = styled.div`
  margin: 10rem;
`;
export const JoinTitle = styled.p`
  font-size: ${theme.fontSize.px40};
`;

export const InputContainer = styled.div<{ focus: boolean; isEmpty: boolean }>`
  position: relative;
  width: 300px;
  margin-top: 20px;

  &:focus-within label {
    color: ${theme.color.primary}; /* Change to desired color */
    display: inline-block;
  }

  > label {
    display: ${({ focus, isEmpty }) =>
      focus || !isEmpty ? "inline-block" : "none"};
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

export const ErrorMessage = styled.p`
  color: ${theme.color.warning};
`;

export const ConfirmButton = styled.button<{ isEnabled: boolean }>`
  width: 330px;
  height: 50px;
  border-radius: 5px; /* Rounded corners */
  background: ${({ isEnabled }) =>
    isEnabled ? theme.color.primary : theme.color.disabled};
  font-weight: 900;
  color: white;
  border: none;
  margin-top: 20px;
`;
