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
  margin-bottom: 20px;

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
  width: 100%;
  padding: 10px 15px;
  font-size: 16px;
  border: 1px solid #c0c0c0; /* Light gray color for border */
  border-radius: 5px; /* Rounded corners */
  color: #9e9e9e; /* Placeholder color */
  height: 25px;
  ::placeholder {
    color: #c0c0c0;
  }

  &:focus::placeholder {
    opacity: 0; /* Hide placeholder on focus */
  }

  &:focus {
    border: 2px solid ${theme.color.primary};
    outline: none;
  }
`;

export const ConfirmButton = styled.button`
  width: 330px;
  height: 50px;
  border-radius: 5px; /* Rounded corners */
  background: ${theme.color.primary};
  font-weight: 900;
  color: white;
  border: none;
`;
