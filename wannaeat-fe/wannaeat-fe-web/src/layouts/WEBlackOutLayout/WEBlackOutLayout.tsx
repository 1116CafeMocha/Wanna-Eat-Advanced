import BlackOutLayoutStyled from "./WEBlackOutLayout";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../stores/store";
import { close } from "../../stores/modalSlice.ts";

const WEBlackOutLayout = () => {
  const dispatch = useDispatch();
  const { isModalVisible } = useSelector((state: RootState) => state.modal);

  const handleBackgroundClick = () => {
    dispatch(close());
  };
  return (
    <BlackOutLayoutStyled
      isModalVisible={isModalVisible}
      onClick={handleBackgroundClick}
    ></BlackOutLayoutStyled>
  );
};

export default WEBlackOutLayout;
