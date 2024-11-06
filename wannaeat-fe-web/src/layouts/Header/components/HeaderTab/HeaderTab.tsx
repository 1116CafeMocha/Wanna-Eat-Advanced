import { HeaderTabButton } from "./HeaderTab.ts";

type HeaderTabProps = {
  title: string;
  onClick: () => void; // onClick 속성 추가
};

const HeaderTab = ({ title, onClick }: HeaderTabProps) => {
  return <HeaderTabButton onClick={onClick}>{title}</HeaderTabButton>;
};

export default HeaderTab;
