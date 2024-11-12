import { useEffect, useState } from "react";
import {
  JoinPageContainer,
  JoinLeftContainer,
  JoinRightContainer,
  JoinTitle,
  InputLabel,
  InputField,
  InputContainer,
  ConfirmButton,
  ErrorMessage,
  DuplicateCheckButton,
} from "./Join";
import { selectEmail } from "@/stores/userSlice";
import { useAppSelector } from "@/stores/store";
import { checkNicknameDuplicate } from "@/api/user/user";
const Join = () => {
  const [userInfo, setUserInfo] = useState({
    nickname: "",
    email: "",
    socialType: "",
    role: "",
    phone: "",
  });

  const [errorType, setErrorType] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const email = useAppSelector(selectEmail);
  const [nickname, setNickname] = useState("");
  const [checkNickname, setCheckNickname] = useState(false);
  const [isVerify, setIsVerify] = useState(false);
  const [index, setIndex] = useState(0);
  const [checkIsNicknameDuplicated, setCheckIsNicknameDuplicated] =
    useState(false);
  const handleNicknameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nickname = e.target.value;
    setIsVerify(false);
    if (nickname.length < 2 || nickname.length > 8) {
      setErrorType("nickname");
      setErrorMessage("닉네임은 2자 이상 8자 이하입니다.");
      setCheckNickname(false);
    } else {
      setErrorType("");
      setErrorMessage("");
      setCheckNickname(true);
    }
    setNickname(e.target.value);
    console.log(checkNickname);
  };

  const handleContinueButtonClick = () => {
    console.log("handleContinueButtonClick");
    setIndex(index + 1);
  };

  const handleDuplicateNicknameCheckButton = async () => {
    const result = await checkNicknameDuplicate(nickname);
    if (result.status === 200) {
      setCheckIsNicknameDuplicated(true);
      setIsVerify(true);
    } else {
      setErrorType("nickname");
      setErrorMessage("중복된 닉네임입니다.");
      setCheckIsNicknameDuplicated(false);
    }
    console.log(result);
  };

  return (
    <JoinPageContainer>
      <JoinLeftContainer>
        <JoinTitle>Wanna Eat 새로운 계정을</JoinTitle>
        <JoinTitle>생성해주세요.</JoinTitle>
        <p>추가 정보만 입력하면 가입이 완료됩니다.</p>
      </JoinLeftContainer>
      <JoinRightContainer>
        <InputContainer focus={true} isEmpty={nickname === ""}>
          <InputLabel>이메일 주소</InputLabel>
          <InputField disabled value={email}></InputField>
        </InputContainer>
        <InputContainer focus={false} isEmpty={nickname === ""}>
          <InputLabel>닉네임</InputLabel>
          <InputField
            onChange={handleNicknameChange}
            value={nickname}
            placeholder={"닉네임을 입력해주세요"}
          ></InputField>
          <DuplicateCheckButton
            onClick={handleDuplicateNicknameCheckButton}
            focus={false}
            isEmpty={nickname === ""}
            showButton={errorType === "nickname"}
          >
            중복검사
          </DuplicateCheckButton>
        </InputContainer>
        {errorType === "nickname" && (
          <ErrorMessage>{errorMessage}</ErrorMessage>
        )}

        <ConfirmButton
          onClick={handleContinueButtonClick}
          disabled={!checkNickname || !checkIsNicknameDuplicated}
          isEnabled={checkNickname && checkIsNicknameDuplicated}
        >
          계속하기
        </ConfirmButton>
      </JoinRightContainer>
    </JoinPageContainer>
  );
};

export default Join;
