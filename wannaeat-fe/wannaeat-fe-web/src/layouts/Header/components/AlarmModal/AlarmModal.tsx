import React from "react";
import { useState, useEffect, useRef } from "react";
import { ModalContainer, AlarmTitle, ModalContent } from "./AlarmModal";
import WETab from "@/components/common/Tab/WETab.jsx";
import AlarmItem from "@/layouts/Header/components/AlarmModal/components/AlarmItem/AlarmItem.tsx";
import { getAlarms } from "@/api/alarm/alarm";

interface Alarm {
  alarmType: string;
  imageUrl: string;
  memberCnt: number;
  menuName: string | null;
  registTime: string;
  reservationId: number;
}

interface AlarmModalProps {
  closeModal: () => void;
}

const AlarmModal: React.FC<AlarmModalProps> = ({ closeModal }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [filteredAlarms, setFilteredAlarms] = useState<Alarm[]>([]);
  const tabs = ["전체", "메뉴주문", "예약신청", "예약취소", "퇴실완료"];
  const alarmTypeMap: Record<number, string> = {
    1: "ORDER_ADDED",
    2: "RESERVATION_CONFIRMED",
    3: "RESERVATION_CANCELED",
    4: "EXIT_COMPLETED",
  };

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchAlarms = async () => {
      const response = await getAlarms();
      console.log("알람데이터", response);
      setAlarms(response);
      setFilteredAlarms(response);
    };
    fetchAlarms();
  }, []);

  useEffect(() => {
    if (activeTab === 0) {
      setFilteredAlarms(alarms);
    } else {
      const filtered = alarms.filter(
        (alarm) => alarm.alarmType === alarmTypeMap[activeTab]
      );
      setFilteredAlarms(filtered);
    }
    console.log("Filtered Alarms:", filteredAlarms);
  }, [activeTab]);

  // 알림창 외부로 마우스 나가면 알림창 닫기
  useEffect(() => {
    const handleMouseLeave = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.relatedTarget as Node)
      ) {
        closeModal();
      }
    };

    if (modalRef.current) {
      modalRef.current.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (modalRef.current) {
        modalRef.current.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [closeModal]);

  return (
    <ModalContainer ref={modalRef}>
      <AlarmTitle>알림</AlarmTitle>
      <WETab
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        fontSize="15px"
      />
      <ModalContent>
        {filteredAlarms &&
          filteredAlarms.map((filteredAlarm, index) => (
            <AlarmItem
              key={index}
              filteredAlarm={filteredAlarm}
              tabs={tabs}
              activeTab={activeTab}
            />
          ))}
      </ModalContent>
    </ModalContainer>
  );
};

export default AlarmModal;
