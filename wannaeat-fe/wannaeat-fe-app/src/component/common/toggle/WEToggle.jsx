import React, { useState } from 'react';
import {
  ToggleContainer,
  ToggleText,
  ToggleCircle,
  ToggleCircleText,
  ToggleBackground,
} from './WEToggle';

const WEToggle = ({ isOn, setIsOn, left, right }) => {
  // const [isOn, setIsOn] = useState(false);

  const handleClickToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <ToggleContainer onClick={handleClickToggle} isOn={isOn}>
      <ToggleBackground isOn={isOn}>
        <ToggleText isOn={isOn}>{isOn ? left : right}</ToggleText>
      </ToggleBackground>
      <ToggleCircle isOn={isOn}>
        <ToggleCircleText>{isOn ? right : left}</ToggleCircleText>
      </ToggleCircle>
    </ToggleContainer>
  );
};

export default WEToggle;
