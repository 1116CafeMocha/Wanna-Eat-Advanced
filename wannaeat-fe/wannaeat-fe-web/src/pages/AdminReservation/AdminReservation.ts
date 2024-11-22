import styled from "styled-components";
import theme from "@/styles/theme";
import Calendar from "react-calendar";

export const AdminReservationContainer = styled.div`
  display: flex;
  height: 90vh;
  margin-top: 10vh;
  padding: 0 10vw;
  position: absolute;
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
  margin-bottom: 3%;
  padding: 0.5rem 1.563rem;
  border-radius: 1.25rem;
  border: ${({ isActive }) =>
    isActive
      ? `1px solid ${theme.color.primary}`
      : `1px solid ${theme.color.disabled}`};
  background-color: ${({ isActive }) =>
    isActive ? theme.color.primary : theme.color.white};
  color: ${({ isActive }) => (isActive ? "white" : "black")};
  cursor: pointer;
  &:hover {
    background-color: ${({ isActive }) =>
      isActive ? theme.color.primary : theme.color.gray};
  }
`;

export const ReservationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 51vh;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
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
  margin-left: 3%;
`;

export const ReservationUser = styled.p`
  display: flex;
  align-items: center;
  font-size: ${theme.fontSize.px17};
  margin: 0;
  > * {
    margin-right: 5px;
  }
`;

export const ReservationUserImg = styled.img`
  width: 30px;
  height: 30px;
`;

export const ReservationTime = styled.p`
  font-size: ${theme.fontSize.px17};
  margin: 0;
  font-weight: bold;
`;

export const RestaurantInfoUserName = styled.p`
  font-weight: bold;
  margin-left: 5px;
`;

export const RestaurantInfoText = styled.span`
  font-weight: 900;
  color: ${theme.color.primary};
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

export const CalendarWrapper = styled.div`
  text-align: -webkit-center;
  border-radius: 8px;
  margin: 10px;
  border: 1px solid ${theme.color.gray};
  flex: 1;
  padding: 2% 5%;
  background-color: ${theme.color.white};
  align-content: center;
`;

export const CircleWrapper = styled.div`
  display: flex;
  margin: 0 3px;
`;

export const CarrotCircle = styled.div`
  width: 7px;
  height: 7px;
  background-color: ${theme.color.statisticsPink};
  border-radius: 50%;
  margin-right: 4px;
  @media (min-width: 480px) {
    width: 10px;
    height: 10px;
  }
`;
export const GrayCircle = styled.div`
  width: 7px;
  height: 7px;
  background-color: ${theme.color.disabled};
  border-radius: 50%;
  margin-right: 4px;
  @media (min-width: 480px) {
    width: 10px;
    height: 10px;
  }
`;

export const CountText = styled.p`
  font-size: 6px;
  font-weight: bold;

  @media (min-width: 480px) {
    font-size: 10px;
  }
`;

export const CalendarStyled = styled(Calendar)`
  .react-calendar {
    width: 90%;
    max-width: 100%;
    background-color: #fff;
    color: #222;
    border-radius: 8px;
    line-height: 1.125em;
    text-align: -webkit-center;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  }
  .react-calendar__tile.react-calendar__month-view__days__day.react-calendar__month-view__days__day--neighboringMonth {
    color: white;

    &:hover {
      color: white;
      background: white;
    }
  }

  /* Navigation section (Year and Month) */
  .react-calendar__navigation {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .react-calendar__navigation__label {
    font-family: "Freesentation-5Medium";
    font-size: 24px;
    color: #ff6528;
  }

  .react-calendar__navigation__label__labelText {
    font-family: "Freesentation-5Medium";
    color: #ff6528;
    font-size: 26px;
  }

  /* Month navigation arrows */
  .react-calendar__navigation button {
    color: #ff6528;
    background: none;
    font-size: 24px; /* Increase font size for arrows */
    padding: 8px; /* Add padding for a larger clickable area */
    border: none;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .react-calendar__navigation button:hover {
    color: #ff8540;
  }

  /* Weekday names (Mon, Tue, etc.) */
  .react-calendar__month-view__weekdays {
    text-align: center;
    font-family: "Freesentation-5Medium";
    color: #444;
    background-color: #f7f7f7;
    border-radius: 8px;
    padding: 10px 0;
    font-size: 16px;
    margin: 1rem 0;
  }

  .react-calendar__viewContainer {
    height: 500px;
  }
  /* Day tiles */
  .react-calendar__tile {
    border: none;
    background: white;
    height: 50px;
    width: 50px;
    font-family: "Freesentation-5Medium";
    border-radius: 8px;
    margin-bottom: 10px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  }

  .react-calendar__tile:enabled:hover,
  .react-calendar__tile:enabled:focus {
    background: #ff6528;
    color: white;
    transform: scale(1.05);
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  }

  /* Today’s tile */
  .react-calendar__tile--now {
    background: #fff1aa;
    border-radius: 6px;
    font-family: "Freesentation-5Medium";
    color: black;
    border: none;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  }

  .react-calendar__tile--now:enabled:hover,
  .react-calendar__tile--now:enabled:focus {
    background: #ff6528;
    color: white;
  }

  /* Active day tile */
  .react-calendar__tile--active {
    background: #ff6528;
    border-radius: 6px;
    font-family: "Freesentation-5Medium";
    color: white;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  }

  .react-calendar__tile--active:enabled:hover,
  .react-calendar__tile--active:enabled:focus {
    background: #ff6528;
    color: white;
  }

  /* Removing underline from abbreviations */
  abbr[title] {
    text-decoration: none;
    font-size: 15px;
    margin-bottom: 10px;
  }
`;
