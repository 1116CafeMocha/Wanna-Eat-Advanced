import theme from "@/styles/theme";
import styled from "styled-components";

export const RestaurantRegistPageContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const RestaurantRegistLeftContainer = styled.div`
  margin: 10rem;
`;

export const RestaurantRegistRightContainer = styled.div`
  margin: 10rem;
`;

export const JoinTitle = styled.p`
  font-size: 43px;
  font-weight: bold;
`;

export const JoinDescription = styled.p`
  font-size: 20px;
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

export const InputCategorySelect = styled.select`
  z-index: 0;
  width: 107%;
  padding: 10px 0 10px 15px;
  font-size: 16px;
  border: 3px solid #c0c0c0;
  border-radius: 5px;
  color: #9e9e9e;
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
  cursor: pointer;
`;

export const InputCategoryOption = styled.option`
  padding-block-end: 0;
  padding-inline: 0;
  min-block-size: 0;
`;
