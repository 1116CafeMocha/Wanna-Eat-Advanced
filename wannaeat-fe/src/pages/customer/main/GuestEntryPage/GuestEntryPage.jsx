import { useSearchParams } from 'react-router-dom';

const GuestEntryPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  console.log('고유난수값', token);

  const restaurantId = 29;
  return <div>게스트 입장페이지</div>;
};

export default GuestEntryPage;
