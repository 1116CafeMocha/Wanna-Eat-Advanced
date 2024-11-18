import { useSearchParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import WEDropdown from '../../../../component/common/dropdown/WEDropdown.jsx';
import { useDurationDropdownStore } from 'stores/common/useDropdownStore.js';
import WEButton from 'component/common/button/WEButton/WEButton.jsx';
import { getRestaurantByQR } from 'api/customer/guest.js';

const GuestEntryPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  console.log('고유난수값', token);
  const navigate = useNavigate();

  const [visitTime, setVisitTime] = useState(''); // 방문 시간
  const [selectedDuration, setSelectedDuration] = useState(null); // 머무는 시간
  const [calculatedEndTime, setCalculatedEndTime] = useState(null); // 종료 시간
  const [memberCount, setMemberCount] = useState(1); // 인원 수

  const durationStore = useDurationDropdownStore();

  // 머무는 시간 드롭다운 초기화
  useEffect(() => {
    const fetchRestaurantId = async () => {
      const response = await getRestaurantByQR(token);
      console.log('qr로 받는 데이터', response);
    };
    fetchRestaurantId();
    durationStore.setItems(['30', '60', '90', '120']);
  }, []);

  // 방문 시간 설정
  useEffect(() => {
    const currentTime = new Date();
    const currentMinutes = currentTime.getMinutes();
    const currentHour = currentTime.getHours();

    const nextHalfHour = currentMinutes <= 30 ? 30 : 60; // 30분 기준 올림
    const visitHour = nextHalfHour === 60 ? currentHour + 1 : currentHour;
    const visitMinutes = nextHalfHour === 60 ? 0 : 30;

    const formattedVisitTime = `${visitHour
      .toString()
      .padStart(2, '0')}:${visitMinutes.toString().padStart(2, '0')}`;
    setVisitTime(formattedVisitTime);
  }, []);

  // 방문 시간과 머무는 시간 선택 후 종료 시간 계산
  useEffect(() => {
    if (visitTime && selectedDuration) {
      const [hour, minute] = visitTime.split(':').map(Number);
      const durationInMinutes = Number(selectedDuration);
      const end = new Date();
      end.setHours(hour);
      end.setMinutes(minute + durationInMinutes);

      const formattedEndTime = `${end
        .getHours()
        .toString()
        .padStart(2, '0')}:${end.getMinutes().toString().padStart(2, '0')}`;
      setCalculatedEndTime(formattedEndTime);
    }
  }, [visitTime, selectedDuration]);

  const handleDurationSelect = (selected) => {
    setSelectedDuration(selected); // 머무는 시간 선택
  };

  const handleMemberCountChange = (e) => {
    const value = Math.max(1, Number(e.target.value)); // 최소값 1로 제한
    setMemberCount(value);
  };

  console.log('인원수', memberCount);
  console.log('끝나는시간', calculatedEndTime);

  const handleShowRestaurantButtonClick = () => {
    navigate('/guest/SeatSelect', {
      state: { token, visitTime, calculatedEndTime },
    });
  };

  return (
    <div>
      <h1>방문 시간 선택</h1>
      <div>
        <h3>방문 시간</h3>
        <p>{visitTime || '계산 중...'}</p>
      </div>
      <div>
        <h3>머무는 시간</h3>
        <WEDropdown
          useDropdownStore={useDurationDropdownStore}
          onSelect={handleDurationSelect}
        />
      </div>
      <div>
        <h3>결과</h3>
        <p>
          방문 시간: {visitTime || '계산 중...'} <br />
          머무는 시간: {selectedDuration || '선택되지 않음'} <br />
          종료 시간: {calculatedEndTime || '계산되지 않음'}
        </p>
      </div>
      <div>
        <h3>인원 수</h3>
        <input
          type="number"
          value={memberCount}
          onChange={handleMemberCountChange}
          min="1"
          placeholder="1"
        />
        명
      </div>
      <WEButton size="long" onClick={handleShowRestaurantButtonClick}>
        이용가능확인/매장보기
      </WEButton>
    </div>
  );
};

export default GuestEntryPage;
