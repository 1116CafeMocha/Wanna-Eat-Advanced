import theme from "../../../../styles/theme";
import styled from "styled-components";

export const RestaurantInfoContainer = styled.div`
  height: 55vh;
  border-radius: 10px;
  border: 1px solid ${theme.color.gray};
  padding: 1rem;
  margin: 2rem;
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
  width: 300px;
  margin: 0 1rem;
`;

export const RestaurantImageWrapper = styled.div`
  display: flex;
`;

export const RestaurantNameInput = styled.input<{
  width?: number;
  height?: number;
}>`
  width: ${(props) => (props.width ? props.width : "300px")};
  height: ${(props) => (props.height ? props.height : "30px")};
  border: 1px solid ${theme.color.disabled};
  border-radius: 5px;
  margin-right: 0.5rem;
  padding: 0 0.5rem;
  &:focus {
    outline: none;
    border: 1px solid ${theme.color.primary};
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
  margin-bottom: 1rem;
  width: 500px;
  place-items: center;
  height: 50px;
  margin-right: 1rem;
`;

export const RestaurantInputTitle = styled.p`
  font-weight: 900;
  margin-top: 1rem;
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px17};
  margin-bottom: 5px;
`;

export const RestaurantInputContainer = styled.div`
  text-align: center;

  > * {
    margin: 1rem 0;
  }
`;

export const RestaurantEditButton = styled.button`
  border: 1px solid ${theme.color.primary};
  border-radius: 5px;
  background-color: white;
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px21};
  padding: 0.5rem;

  &:hover {
    background-color: ${theme.color.primary};
    color: white;
  }
`;

export const RestaurantDropdownInputTitle = styled.p`
  width: 300px;
  margin: 0 1rem;
  font-family: "Freesentation-5Medium";
  font-size: ${theme.fontSize.px17};
`;

export const RestaurantImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 5px;
`;
