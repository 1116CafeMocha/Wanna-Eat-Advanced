import { HeaderTabButton } from "./HeaderTab.ts";

type HeaderTabProps = {
  title: string;
};

const HeaderTab = ({ title }: HeaderTabProps) => {
  return <HeaderTabButton>{title}</HeaderTabButton>;
};

export default HeaderTab;
