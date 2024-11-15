import { useEffect, useState } from "react";
import {
  MyPageContainer,
  MyPageTopTitleContainer,
  MyPageTopTitle,
  EditIcon,
  InputContainer,
  InputLabel,
  InputField,
  DuplicateCheckButton,
  EditConfirmButton,
  EditCancelButton,
} from "./MyPage";
import Edit from "../../assets/user/edit.svg";
import {
  getMyInfo,
  editNickname,
  checkNicknameDuplicate,
} from "../../api/user/user";
import { selectNickname, updateNickname } from "@/stores/userSlice";
import { useDispatch } from "react-redux";
import { errorNotify, notify } from "@/utils/notify";
const MyPage = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchMyInfo = async () => {
      const result = await getMyInfo();
      const userInfo = result.data.data;
      console.log();
      setNickname(userInfo.nickname);
      setNewNickname(userInfo.nickname);
      setEmail(userInfo.email);
      setPhone(userInfo.phone);
    };
    fetchMyInfo();
  }, []);
  const [nickname, setNickname] = useState("");
  const [newNickname, setNewNickname] = useState("");

  const [isCheckNickname, setIsCheckNickname] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [isEditNickname, setIsEditNickname] = useState(false);

  const handleEditButtonClick = () => {
    setIsEditNickname(true);
  };

  const handleDuplicateNicknameCheckButton = async () => {
    const result = await checkNicknameDuplicate(newNickname);
    if (result.status === 200) {
      setIsCheckNickname(true);
      notify("사용 가능한 닉네임입니다");
    } else {
      errorNotify(result.response.data.message);
    }
  };

  const handleEditConfirmButtonClick = async () => {
    if (!isCheckNickname) {
      errorNotify("닉네임 중복 검사를 해주세요");
      return;
    }
    const result = await editNickname(newNickname);
    if (result.status === 200) {
      setIsEditNickname(false);
      dispatch(updateNickname(newNickname));
      setNickname(newNickname);
      notify("닉네임 변경 성공");
    } else {
      errorNotify(result.response.data.message);
    }
  };
  const handleEditCancelButtonClick = () => {
    setIsEditNickname(false);
  };
  return (
    <MyPageContainer>
      {isEditNickname ? (
        <div>
          <InputContainer>
            <InputLabel>새로운 닉네임</InputLabel>
            <InputField
              value={newNickname}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setNewNickname(e.target.value)
              }
            />
            <DuplicateCheckButton
              onClick={handleDuplicateNicknameCheckButton}
              focus={false}
              isEmpty={nickname === ""}
            >
              중복검사
            </DuplicateCheckButton>
          </InputContainer>
          <EditConfirmButton onClick={handleEditConfirmButtonClick}>
            수정
          </EditConfirmButton>
          <EditCancelButton onClick={handleEditCancelButtonClick}>
            취소
          </EditCancelButton>
        </div>
      ) : (
        <MyPageTopTitleContainer>
          <MyPageTopTitle>{nickname}님</MyPageTopTitle>
          <EditIcon src={Edit} onClick={handleEditButtonClick} />
        </MyPageTopTitleContainer>
      )}
      <InputContainer>
        <InputLabel>이메일</InputLabel>
        <InputField value={email} disabled></InputField>
      </InputContainer>

      <InputContainer>
        <InputLabel>휴대전화</InputLabel>
        <InputField value={phone} disabled></InputField>
      </InputContainer>
    </MyPageContainer>
  );
};

export default MyPage;
