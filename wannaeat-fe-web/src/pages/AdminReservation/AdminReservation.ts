import styled from "styled-components";
import theme from "@/styles/theme";

export const AdminReservationContainer = styled.div`
  display: flex;
  height: 90vh;
  margin-top: 10vh;
  padding: 0 10vw;
`;

export const CalendarSection = styled.div`
  flex: 1;
  padding: 2% 5%;
  background-color: ${theme.color.white};
`;

export const ReservationSection = styled.div`
  flex: 1;
  padding: 2% 5%;
  background-color: rgba(255, 241, 170, 0.5);
`;

export const FilterButtons = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 3% 0;
`;

export const FilterButton = styled.button<{ isActive: boolean }>`
  padding: 8px 16px;
  border-radius: 20px;
  border: ${({ isActive }) =>
    isActive
      ? `1px solid ${theme.color.primary}`
      : `1px solid ${theme.color.disabled}`};
  background-color: ${({ isActive }) =>
    isActive ? theme.color.primary : theme.color.white};
  color: ${({ isActive }) => (isActive ? "white" : "black")};
  cursor: pointer;
`;

export const ReservationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ReservationItem = styled.div`
  background-color: ${theme.color.white};
  border: 1px solid ${theme.color.disabled};
  padding: 10px;
  border-radius: 8px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

export const NoReservation = styled.div`
  color: #888;
  text-align: center;
  margin-top: 20px;
`;

export const IconWrapper = styled.div`
  width: 3.75rem;
  height: 3.75rem;
  background-color: #ddd; // 예시로 회색 배경 추가
  border-radius: 8px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const ReservationUser = styled.p`
  font-size: ${theme.fontSize.px17};
  margin: 0;
`;

export const ReservationTime = styled.p`
  font-size: ${theme.fontSize.px17};
  margin: 0;
`;

export const ReservationDetails = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
`;

export const ReservationTable = styled.span`
  font-size: ${theme.fontSize.px17};
`;

export const ReservationHeadcount = styled.span`
  font-size: ${theme.fontSize.px17};
`;

export const WeekText = styled.p`
  text-align: center;
  font-size: ${theme.fontSize.px30};
  color: ${theme.color.primary};
`;

export const DayText = styled.p`
  text-align: center;
  font-size: 80px;
  color: ${theme.color.primary};
`;

export const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
`;

export const PageButton = styled.button<{ isActive: boolean }>`
  border: 1px solid ${theme.color.disabled};
  padding: 8px 12px;
  margin: 0 4px;
  border-radius: 4px;
  background-color: ${({ isActive }) =>
    isActive ? theme.color.primary : theme.color.white};
  color: ${({ isActive }) => (isActive ? theme.color.white : "black")};
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${theme.color.disabled};
  }
`;

export const ArrowButton = styled.button`
  border: 1px solid ${theme.color.disabled};
  padding: 8px 12px;
  margin: 0 4px;
  border-radius: 4px;
  background-color: ${theme.color.white};
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${theme.color.disabled};
  }

  &:disabled {
    cursor: not-allowed;
    background-color: ${theme.color.disabled};
    color: ${theme.color.disabled};
  }
`;
