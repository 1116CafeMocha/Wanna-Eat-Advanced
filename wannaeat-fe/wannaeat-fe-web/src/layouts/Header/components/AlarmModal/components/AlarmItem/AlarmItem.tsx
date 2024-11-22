import React from "react";
import {
  AlarmContainer,
  AlarmIcon,
  AlarmContent,
  AlarmType,
  AlarmTime,
} from "./AlarmItem";
import { useNavigate } from "react-router-dom";
import MiniMan from "@/assets/common/MiniMan.png";
interface AlarmItemProps {
  filteredAlarm: {
    alarmType: string;
    imageUrl: string;
    memberCnt: number;
    menuName: string | null;
    registTime: string;
    reservationId: number;
  };
  tabs: string[];
  activeTab: number;
}

const alarmTypeTextMap: Record<string, string> = {
  ORDER_ADDED: "메뉴주문",
  RESERVATION_CONFIRMED: "예약신청",
  RESERVATION_CANCELED: "예약취소",
  EXIT_COMPLETED: "퇴실완료",
};

const AlarmItem: React.FC<AlarmItemProps> = ({
  filteredAlarm,
  tabs,
  activeTab,
}) => {
  const navigate = useNavigate();

  const handleAlarmClick = () => {
    navigate(`/reservation/detail/${filteredAlarm.reservationId}`);
  };

  const alarmTypeText =
    activeTab === 0
      ? alarmTypeTextMap[filteredAlarm.alarmType]
      : tabs[activeTab];

  return (
    <>
      <AlarmContainer onClick={handleAlarmClick}>
        <AlarmIcon
          src={filteredAlarm.imageUrl ? filteredAlarm.imageUrl : MiniMan}
        />
        <AlarmContent>
          <AlarmType>[{alarmTypeText}]</AlarmType>
          <div>예약 인원: {filteredAlarm.memberCnt}명</div>
          {filteredAlarm.menuName && <div>{filteredAlarm.menuName} 추가</div>}
          <AlarmTime>{filteredAlarm.registTime}</AlarmTime>
        </AlarmContent>
      </AlarmContainer>
    </>
  );
};

export default AlarmItem;
