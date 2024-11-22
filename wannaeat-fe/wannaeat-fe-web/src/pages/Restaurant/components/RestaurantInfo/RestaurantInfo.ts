import theme from "../../../../styles/theme";
import styled from "styled-components";

export const RestaurantInfoContainer = styled.div`
  border-radius: 10px;
  border: 1px solid ${theme.color.gray};
  padding: 0.5rem;
  margin-top: 1rem;
`;

export const RestaurantTopInputContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const RestaurantBottomInputContainer = styled.div`
  display: flex;
  flex-direction: row;
  margin-top: 3rem;
`;
export const RestaurantImageInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 50%;
  margin: 0 0.5rem;
`;

export const RestaurantImg = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 10px;
`;
export const RestaurantImageWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
`;

export const RestaurantNameInput = styled.input<{
  width?: number;
  height?: string;
}>`
  width: ${(props) => (props.width ? props.width : "50%")};
  height: ${(props) => (props.height ? props.height : "40px")};
  border: 1px solid ${theme.color.disabled};
  border-radius: 5px;
  margin-right: 0.5rem;
  padding: 0 0.5rem;
  &:focus {
    outline: none;
    border: 3px solid ${theme.color.primary};
  }
`;
export const RestaurantInfoTitle = styled.p`
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px21};
`;

export const RestaurantInputWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 0.3rem;
  place-items: center;
  height: 45px;
  margin: 1rem;
`;

export const RestaurantInputTitle = styled.p`
  margin-top: 1rem;
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px17};
  margin-bottom: 2px;
`;

export const RestaurantInputContainer = styled.div`
  text-align: center;

  > * {
    margin: 0.5rem 0;
  }
`;

export const RestaurantEditButton = styled.button`
  border: 2px solid ${theme.color.primary};
  border-radius: 5px;
  background-color: white;
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px21};
  padding: 0.5rem;
  margin: 0;
  &:hover {
    background-color: ${theme.color.primary};
    color: white;
  }
`;

export const RestaurantDropdownInputTitle = styled.p`
  width: 300px;
  margin: 0 0.5rem;
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px17};
`;

export const RestaurantImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 5px;
`;
