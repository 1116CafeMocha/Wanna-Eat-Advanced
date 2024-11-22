import styled from '@emotion/styled/macro';
import theme from '../../../style/common/theme';

const DropdownContainer = styled.div`
  position: relative;
  width: ${(props) => props.width};
  margin: 0 auto;
`;
const DropdownLabelStyled = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  height: ${(props) => props.height};
  background-color: ${theme.color.white};
  font-size: ${theme.fontSize.px11};
  border-radius: 0.3rem;
  border: 0.5px solid ${theme.color.disabled};
  padding: 0 10px;
  color: ${theme.color.info};
  align-items: center;

  @media (min-width: 480px) {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    height: ${(props) => props.height};
    background-color: ${theme.color.white};
    font-size: ${theme.fontSize.px13};
    border-radius: 0.3rem;
    border: 0.5px solid ${theme.color.disabled};
    padding: 0 10px;
    color: ${theme.color.info};
    align-items: center;
  }
`;

const IconStyled = styled.img`
  width: 14px;
  height: 14px;
`;

const DropdownSelectOptions = styled.ul`
  display: ${(props) => {
    if (!props.isShowOption) return 'none';
    return undefined;
  }};
  position: absolute; /* 절대 위치로 설정 */
  top: 100%; /* 라벨의 아래쪽에 위치하도록 설정 */
  margin-block-end: 0;
  padding-inline-start: 0;
  margin-block-start: 0;
  list-style-type: 0;
  max-height: 93px;
  overflow-y: auto;
  text-align: none;
  list-style: none;
  width: 100%;
`;

const DropdownSelectOption = styled.li`
  position: relative;
  height: ${(props) => props.height};
  background-color: ${theme.color.white};
  font-size: ${theme.fontSize.px13};
  list-style: none;
  border-radius: 0.3rem;
  border: 0.5px solid ${theme.color.disabled};
  padding: 0 10px;
  color: ${theme.color.info};
  align-content: center;

  :hover {
    color: ${theme.color.white};
    background-color: ${theme.color.primary};
  }
`;
export {
  DropdownContainer,
  DropdownLabelStyled,
  IconStyled,
  DropdownSelectOptions,
  DropdownSelectOption,
};
