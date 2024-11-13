import React, { useState, useEffect } from "react";
import Main1 from "@/pages/Main/components/Main1/Main1.tsx";
import Main2 from "@/pages/Main/components/Main2/Main2.tsx";
import Main3 from "@/pages/Main/components/Main3/Main3.tsx";
import {
  MultiPageContainer,
  ContainerWrapper,
  DotContainer,
  Dot,
} from "@/pages/Main/Main";

const Main = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const pages = [<Main1 />, <Main2 />, <Main3 />];

  const handleScroll = (event: WheelEvent) => {
    if (event.deltaY > 0 && pageIndex < pages.length - 1) {
      setPageIndex(pageIndex + 1); // 아래로 스크롤
    } else if (event.deltaY < 0 && pageIndex > 0) {
      setPageIndex(pageIndex - 1); // 위로 스크롤
    }
  };

  useEffect(() => {
    window.addEventListener("wheel", handleScroll);
    return () => window.removeEventListener("wheel", handleScroll);
  }, [pageIndex]);

  return (
    <ContainerWrapper>
      <MultiPageContainer pageIndex={pageIndex}>
        {pages.map((page, index) => (
          <div key={index} style={{ height: "100vh" }}>
            {page}
          </div>
        ))}
      </MultiPageContainer>
      <DotContainer>
        {pages.map((_, index) => (
          <Dot key={index} isActive={index === pageIndex} />
        ))}
      </DotContainer>
    </ContainerWrapper>
  );
};

export default Main;
