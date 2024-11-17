import { useSearchParams } from 'react-router-dom';
const GuestEntryPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  console.log('고유난수값', token);

  return <div>선택페이지</div>;
};

export default GuestEntryPage;
