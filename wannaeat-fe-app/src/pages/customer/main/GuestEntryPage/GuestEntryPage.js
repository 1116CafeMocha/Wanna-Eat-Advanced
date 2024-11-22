import styled from '@emotion/styled';
import WEButton from 'component/common/button/WEButton/WEButton.jsx';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  text-align: center;
  background-color: #f9f9f9;
  border-radius: 10px;
`;

export const Title = styled.h1`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #333;
`;

export const SubTitle = styled.h3`
  font-size: 18px;
  font-weight: bold;
  color: #666;
  margin-bottom: 10px;
`;

export const StartTime = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const TimeDisplay = styled.p`
  font-size: 16px;
  color: #555;
  background-color: #fff;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  margin-bottom: 20px;
`;

export const DropdownWrapper = styled.div`
  margin-bottom: 20px;
`;

export const ButtonWrapper = styled.div`
  margin-top: 30px;
`;

export const StyledWEButton = styled(WEButton)`
  background-color: #ff7f50;
  color: white;
  font-size: 16px;
  font-weight: bold;
  padding: 12px 20px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  &:hover {
    background-color: #ff6347;
  }
`;
