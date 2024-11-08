import styled from "styled-components";

const ColumnWrapperStyled = styled.div`
  width: 100%;
  height: 80%;

  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.03);
  }
`;

export { ColumnWrapperStyled };
