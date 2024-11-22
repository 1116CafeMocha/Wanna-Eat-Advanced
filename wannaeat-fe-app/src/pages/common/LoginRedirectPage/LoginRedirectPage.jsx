import { getToken, giveFcmToken } from 'api/common/login';
import { createAccount, getMyAccountList } from 'api/common/ssafyPay/account';
import {
  createSsafyPayAccount,
  getSsafyPayAccount,
} from 'api/common/ssafyPay/user';
import { getFcmToken } from '../../../firebase/firebaseCloudMessaging';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useCommonStore, { ROLE } from 'stores/common/useCommonStore';
import { decodeJWT } from 'utils/decode-token';

const LoginRedirectPage = () => {
  const { getUserInfo, setEmail, setSocialType } = useCommonStore();
  const navigate = useNavigate();
  const setUserInfo = (email, socialType) => {
    setEmail(email);
    setSocialType(socialType);
  };
  useEffect(() => {
    console.log('hi');
    const getLoginStatus = async () => {
      console.log('getLoginStatus@@@@');

      const result = await getToken();
      console.log('result@@@@@@@@@', result);
      const accessToken = result.headers['authorization-wannaeat'];
      const decodedJWT = decodeJWT(accessToken);
      console.log('decodedJWT', decodedJWT);

      setUserInfo(decodedJWT.email, decodedJWT.socialType);
      const fcmToken = await getFcmToken();
      await giveFcmToken(fcmToken);

      if (decodedJWT.role === ROLE.GUEST) {
        navigate('/join');
        console.log('ROLE.GUEST');
      } else if (decodedJWT.role === ROLE.CUSTOMER) {
        console.log('ROLE.CUSTOMER');
        localStorage.setItem('role', 'CUSTOMER');

        const accountResult = await getSsafyPayAccount(decodedJWT.email);
        if (accountResult.status !== 201) {
          await createSsafyPayAccount(decodedJWT.email);
        }
        const depositAccountResult = await getMyAccountList();
        console.log(depositAccountResult);
        if (depositAccountResult.status !== 200) {
          await createAccount();
        }
        navigate('/customer');
      } else {
        console.log('ROLE.MANAGER');
        localStorage.setItem('role', 'MANAGER');

        if (decodedJWT.restaurantId) {
          window.localStorage.setItem('restaurantId', decodedJWT.restaurantId);
        }
        navigate('/manager');
      }
    };
    const urlParams = new URLSearchParams(window.location.search);
    const redirectedFromSocialLogin = urlParams.get(
      'redirectedFromSocialLogin'
    );
    if (redirectedFromSocialLogin) {
      getLoginStatus();
    }
  }, []);

  return <div></div>;
};

export default LoginRedirectPage;
