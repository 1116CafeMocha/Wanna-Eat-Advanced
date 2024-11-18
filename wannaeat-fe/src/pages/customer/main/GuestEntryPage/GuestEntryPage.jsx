import { useSearchParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import WEDropdown from '../../../../component/common/dropdown/WEDropdown.jsx';
import { useDurationDropdownStore } from 'stores/common/useDropdownStore.js';
import WEButton from 'component/common/button/WEButton/WEButton.jsx';
import { getRestaurantByQR } from 'api/customer/guest.js';
import {
  Container,
  Title,
  SubTitle,
  TimeDisplay,
  DropdownWrapper,
  ButtonWrapper,
  StyledWEButton,
  StartTime,
} from './GuestEntryPage.js';

const GuestEntryPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  console.log('고유난수값', token);
  const navigate = useNavigate();

  const [visitTime, setVisitTime] = useState(''); // 방문 시간
  const [selectedDuration, setSelectedDuration] = useState(null); // 머무는 시간
  const [calculatedEndTime, setCalculatedEndTime] = useState(null); // 종료 시간
  const [restaurantId, setRestaurantId] = useState(null);

  const durationStore = useDurationDropdownStore();

  // 머무는 시간 드롭다운 초기화
  useEffect(() => {
    const fetchRestaurantId = async () => {
      const response = await getRestaurantByQR(token);
      console.log('qr로 받는 데이터', response);
      setRestaurantId(response.data.data.restaurantId);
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

  console.log('끝나는시간', calculatedEndTime);

  const handleShowRestaurantButtonClick = () => {
    navigate('/guest/SeatSelect', {
      //   state: { token, visitTime, calculatedEndTime },
      state: { token, visitTime, calculatedEndTime, restaurantId },
    });
  };

  return (
    <Container>
      <Title>방문 시간 선택</Title>
      <SubTitle>얼마나 계실건가요?</SubTitle>
      <StartTime>
        <SubTitle>이용 시작 시간</SubTitle>
        <TimeDisplay>{visitTime || '계산 중...'}</TimeDisplay>
      </StartTime>
      <DropdownWrapper>
        <SubTitle>식당 머무는 시간</SubTitle>
        <WEDropdown
          useDropdownStore={useDurationDropdownStore}
          onSelect={handleDurationSelect}
        />
      </DropdownWrapper>
      <ButtonWrapper>
        <StyledWEButton onClick={handleShowRestaurantButtonClick}>
          이용가능확인/매장보기
        </StyledWEButton>
      </ButtonWrapper>
    </Container>
  );
};

export default GuestEntryPage;
