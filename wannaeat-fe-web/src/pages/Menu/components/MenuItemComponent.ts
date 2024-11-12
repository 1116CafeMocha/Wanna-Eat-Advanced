import styled from 'styled-components';

export const MenuItemContainer = styled.div`
  width: 200px;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  position: relative; /* for positioning Delete button */
`;

export const MenuItemImage = styled.img`
  width: 100%;
  height: 150px;
  background-color: #f0f0f0;
  margin-bottom: 2rem;
`;

export const DeleteButton = styled.button`
  position: absolute;
  top: -5px;
  right: -5px;
  background: transparent;
  border: none;
  cursor: pointer;

  img {
    width: 40px;
    height: 40px;
  }
`;
