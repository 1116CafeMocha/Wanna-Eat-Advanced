import Logo from 'assets/icons/header/logo-picture.svg';
import {
  CreateQRPageContainer,
  CreateQRPageLogo,
  CreateQRPageTitle,
  EnterButton,
  EnterTitle,
} from './CreateQRPage';
import { createQR } from 'api/customer/guest.js';

const restaurantId = 29;

const handleEnterButtonClick = async () => {
  const response = await createQR(restaurantId);
  console.log(response);
};

const CreateQRPage = () => {
  return (
    <CreateQRPageContainer>
      <CreateQRPageLogo src={Logo} />
      <CreateQRPageTitle>싸은우 식당</CreateQRPageTitle>
      <EnterButton onClick={handleEnterButtonClick}>
        <EnterTitle>입장하기</EnterTitle>
      </EnterButton>
    </CreateQRPageContainer>
  );
};

export default CreateQRPage;
