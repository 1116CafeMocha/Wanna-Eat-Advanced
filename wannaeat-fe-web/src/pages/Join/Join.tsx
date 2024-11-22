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
import {
  selectEmail,
  selectSocialType,
  updateNickname,
} from "@/stores/userSlice";
import { useAppSelector } from "@/stores/store";
import {
  checkNicknameDuplicate,
  sendPhoneNumberCode,
  verifyPhoneNumber,
  signUp,
} from "@/api/user/user";
import { useNavigate } from "react-router-dom";
import { login } from "@/stores/loginSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Join = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [errorType, setErrorType] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const socialType = useAppSelector(selectSocialType);
  const email = useAppSelector(selectEmail);
  const [nickname, setNickname] = useState("");
  const [checkNickname, setCheckNickname] = useState(false);
  const [isNicknameVerify, setIsNicknameVerify] = useState(false);

  const [isPhoneNumberCodeSent, setIsPhoneNumberCodeSent] = useState(false);
  const [isPhoneNumberVerify, setIsPhoneNumberVerify] = useState(false);
  const [index, setIndex] = useState(0);
  const [checkIsNicknameDuplicated, setCheckIsNicknameDuplicated] =
    useState(false);
  const notify = () => {
    return toast.success("회원가입을 완료했습니다", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  const [phoneNumber, setPhoneNumber] = useState("");
  const [verifyCode, setVerifyCode] = useState("");
  const handleNicknameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nickname = e.target.value;
    setIsNicknameVerify(false);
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
  };

  const handleContinueButtonClick = () => {
    setIndex(index + 1);
  };

  const handleDuplicateNicknameCheckButton = async () => {
    const result = await checkNicknameDuplicate(nickname);
    if (result.status === 200) {
      setCheckIsNicknameDuplicated(true);
      setIsNicknameVerify(true);
    } else {
      setErrorType("nickname");
      setErrorMessage("중복된 닉네임입니다.");
      setCheckIsNicknameDuplicated(false);
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phoneNumber = e.target.value;
    setPhoneNumber(phoneNumber);
  };

  const handleSendPhoneNumberCode = async () => {
    const result = await sendPhoneNumberCode(phoneNumber, socialType);
    if (result.status === 201) {
      setErrorType("phoneNumber");
      setErrorMessage("인증번호 전송에 성공했습니다.");
      setIsPhoneNumberCodeSent(true);
    }
  };

  const handleCheckPhoneNumberCode = async () => {
    const result = await verifyPhoneNumber(phoneNumber, socialType, verifyCode);
    if (result.status === 200) {
      setIsPhoneNumberVerify(true);
      setErrorType("code");
      setErrorMessage("휴대번호 인증에 성공했습니다.");
    }
  };
  const handleJoinButtonClick = async () => {
    const result = await signUp(nickname, phoneNumber);
    if (result.status === 201) {
      dispatch(updateNickname(nickname));
      dispatch(login());
      notify();
      navigate("/restaurant-regist");
    }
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
        {index === 0 && (
          <div>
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
          </div>
        )}
        {index === 1 && (
          <div>
            <InputContainer focus={false} isEmpty={nickname === ""}>
              <InputLabel>휴대번호</InputLabel>
              <InputField
                onChange={handlePhoneNumberChange}
                value={phoneNumber}
                placeholder={"휴대번호를 입력해주세요"}
              ></InputField>
              <DuplicateCheckButton
                onClick={handleSendPhoneNumberCode}
                focus={false}
                isEmpty={phoneNumber === ""}
                showButton={errorType === "nickname"}
              >
                인증 요청
              </DuplicateCheckButton>
            </InputContainer>
            {errorType === "phoneNumber" && (
              <ErrorMessage>{errorMessage}</ErrorMessage>
            )}
            {isPhoneNumberCodeSent && (
              <div>
                <InputContainer focus={false} isEmpty={phoneNumber === ""}>
                  <InputLabel>인증번호</InputLabel>
                  <InputField
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setVerifyCode(e.target.value)
                    }
                    value={verifyCode}
                    placeholder={"인증번호를 입력해주세요"}
                  ></InputField>
                  <DuplicateCheckButton
                    onClick={handleCheckPhoneNumberCode}
                    focus={false}
                    isEmpty={phoneNumber === ""}
                    showButton={errorType === "nickname"}
                  >
                    인증번호 확인
                  </DuplicateCheckButton>
                </InputContainer>
                {errorType === "code" && (
                  <ErrorMessage>{errorMessage}</ErrorMessage>
                )}
              </div>
            )}
          </div>
        )}
        {index === 0 && (
          <div>
            <ConfirmButton
              onClick={handleContinueButtonClick}
              disabled={!checkNickname || !checkIsNicknameDuplicated}
              isEnabled={checkNickname && checkIsNicknameDuplicated}
            >
              계속하기
            </ConfirmButton>
          </div>
        )}
        {index === 1 && (
          <div>
            <ConfirmButton
              onClick={handleJoinButtonClick}
              disabled={!isPhoneNumberVerify}
              isEnabled={isPhoneNumberVerify}
            >
              가입하기
            </ConfirmButton>
          </div>
        )}
      </JoinRightContainer>
    </JoinPageContainer>
  );
};

export default Join;
