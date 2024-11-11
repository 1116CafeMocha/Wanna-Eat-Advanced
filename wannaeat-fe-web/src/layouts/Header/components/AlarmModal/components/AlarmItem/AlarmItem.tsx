import React from "react";
import {
  AlarmContainer,
  AlarmIcon,
  AlarmContent,
  AlarmType,
  AlarmTime,
} from "./AlarmItem";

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

const AlarmItem: React.FC<AlarmItemProps> = ({
  filteredAlarm,
  tabs,
  activeTab,
}) => {
  console.log("AlarmItem Props:", filteredAlarm);
  return (
    <>
      <AlarmContainer>
        <AlarmIcon src={filteredAlarm.imageUrl} alt="알림 아이콘" />
        <AlarmContent>
          <AlarmType>[{tabs[activeTab]}]</AlarmType>
          <div>예약 인원: {filteredAlarm.memberCnt}명</div>
          {filteredAlarm.menuName && <div>{filteredAlarm.menuName} 추가</div>}
          <AlarmTime>{filteredAlarm.registTime}</AlarmTime>
        </AlarmContent>
      </AlarmContainer>
    </>
  );
};

export default AlarmItem;
