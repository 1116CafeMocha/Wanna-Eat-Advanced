import styled from "styled-components";

// 알림 컨테이너 스타일
export const AlarmContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #ddd; /* 하단 실선 */
`;

// 알림 아이콘 스타일 (왼쪽에 고정, 가운데 정렬)
export const AlarmIcon = styled.img`
  width: 60px;
  height: 60px;
  margin-right: 5px;
  align-self: center; /* 아이콘을 위아래 가운데 정렬 */
  border-radius: 50%;
  border: 2px solid #c0c0c0;
`;

// 알림 내용 스타일 (가운데 정렬)
export const AlarmContent = styled.div`
  flex-grow: 1;
  font-size: 15px;
  margin-left: 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

// 알림 타입 스타일 (알림 제목)
export const AlarmType = styled.div`
  font-weight: bold;
  font-size: 17px;
  margin-bottom: 5px;
`;

// 세부 내용 스타일 (테이블 정보와 세부 사항)
export const AlarmDetails = styled.div`
  color: #666;
  font-size: 14px;
`;

// 알림 시간 스타일 (우측에 위치)
export const AlarmTime = styled.div`
  color: #888;
  font-size: 13px;
  text-align: right;
  align-self: flex-start;
  margin-top: 10px;
`;
