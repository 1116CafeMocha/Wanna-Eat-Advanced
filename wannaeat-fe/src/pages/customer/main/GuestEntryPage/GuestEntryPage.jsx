import { useSearchParams } from 'react-router-dom';
import useHeaderStore from 'stores/common/useHeaderStore';
import { useEffect } from 'react';

const GuestEntryPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  console.log('고유난수값', token);

  const restaurantId = 29;

  const { setIsCarrot, setPageName, setIsShowLogo, setIsShowBackIcon } =
    useHeaderStore();
  useEffect(() => {
    setIsCarrot(false);
    setPageName('테이블 선택');
    setIsShowLogo(false);
    setIsShowBackIcon(false);
  }, []);

  return <div>게스트 입장페이지</div>;
};

export default GuestEntryPage;
