import styled from "styled-components";
import theme from "@/styles/theme.js";

const ImageWrapperStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 100%;
  height: 90%;
`;

const ImageWithLabelStyled = styled.div<{ isWorst: boolean }>`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 90%;
  height: 28%;
  border-radius: 0.625rem;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
  padding-inline: 5%;

  &:nth-child(1) {
    background-color: ${(props) =>
      props.isWorst ? `${theme.color.disabled}` : `${theme.color.primary}`};
    color: ${(props) => (props.isWorst ? "black" : "white")};
  }

  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.05);
  }
`;

const ImageStyled = styled.img`
  width: 50px;
  height: 50px;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 50%;
  object-fit: cover;
`;

const LabelStyled = styled.div`
  max-width: 80px;
  display: inline-block;
  font-size: ${theme.fontSize.px17};
  font-weight: ${theme.fontWeight.default};
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  margin-left: 8%;
`;

const NumberOfOrdersStyled = styled.div`
  max-width: 80px;
  display: inline-block;
  font-size: ${theme.fontSize.px15};
  font-weight: ${theme.fontWeight.default};
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  margin-left: 8%;
`;

export {
  ImageWrapperStyled,
  ImageStyled,
  LabelStyled,
  ImageWithLabelStyled,
  NumberOfOrdersStyled,
};
