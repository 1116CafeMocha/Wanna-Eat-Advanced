import styled from 'styled-components';

export const CategoryItemContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;  
  margin: 0.5rem 0;       
  border-radius: 4px;     
  background-color: #f9f9f9; 
  cursor: pointer;
  
  &:hover {
    background-color: #f1f1f1; 
  }
`;