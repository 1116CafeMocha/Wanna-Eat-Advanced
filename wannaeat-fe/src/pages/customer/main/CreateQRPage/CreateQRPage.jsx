import Logo from 'assets/icons/header/logo-picture.svg';
import {
  CreateQRPageContainer,
  CreateQRPageLogo,
  CreateQRPageTitle,
  EnterButton,
  EnterTitle,
} from './CreateQRPage';

const CreateQRPage = () => {
  return (
    <CreateQRPageContainer>
      <CreateQRPageLogo src={Logo} />
      <CreateQRPageTitle>싸은우 식당</CreateQRPageTitle>
      <EnterButton>
        <EnterTitle>입장하기</EnterTitle>
      </EnterButton>
    </CreateQRPageContainer>
  );
};

export default CreateQRPage;
