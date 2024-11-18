import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { getRestaurantByQR } from 'api/customer/guest.js';

const GuestEntryPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  console.log('고유난수값', token);

  useEffect(async () => {
    const response = await getRestaurantByQR();
    console.log(response);
  }, []);

  return <div>선택페이지</div>;
};

export default GuestEntryPage;
