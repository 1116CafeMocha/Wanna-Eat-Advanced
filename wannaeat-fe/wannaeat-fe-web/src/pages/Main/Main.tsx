import React, { useState, useEffect, useCallback } from "react";
import Main1 from "@/pages/Main/components/Main1/Main1.tsx";
import Main2 from "@/pages/Main/components/Main2/Main2.tsx";
import Main3 from "@/pages/Main/components/Main3/Main3.tsx";
import {
  MultiPageContainer,
  ContainerWrapper,
  DotContainer,
  Dot,
} from "@/pages/Main/Main";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/stores/store.ts";
import { selectLogin } from "@/stores/loginSlice.ts";

const Main = () => {
  const navigate = useNavigate();
  const isLogin = useAppSelector(selectLogin);
  const [pageIndex, setPageIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false); // 스크롤 중인지 상태 관리
  const [animateIndex, setAnimateIndex] = useState<number | null>(null); // 애니메이션 대상
  const [animateKey, setAnimateKey] = useState(0); // 애니메이션 트리거 키
  const pages = [<Main1 setPageIndex={setPageIndex} />, <Main2 />, <Main3 />];

  const handleScroll = useCallback(
    (event: WheelEvent) => {
      if (isScrolling) return; // 스크롤 중이면 무시

      if (event.deltaY > 0 && pageIndex < pages.length - 1) {
        // 아래로 스크롤
        setPageIndex((prev) => prev + 1);
      } else if (event.deltaY < 0 && pageIndex > 0) {
        // 위로 스크롤
        setPageIndex((prev) => prev - 1);
      }

      // 스크롤 상태 설정
      setIsScrolling(true);
      setTimeout(() => setIsScrolling(false), 600); // 0.7초 후 스크롤 가능
    },
    [pageIndex, isScrolling, pages.length]
  );

  useEffect(() => {
    const restaurantId = localStorage.getItem("restaurantId");
    if (isLogin && restaurantId === "null") {
      navigate("/restaurant-regist");
    }
    window.addEventListener("wheel", handleScroll);
    return () => window.removeEventListener("wheel", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    // 페이지가 변경될 때 애니메이션 실행 대상 설정
    setAnimateIndex(pageIndex);
    setAnimateKey((prev) => prev + 1); // 트리거 키 변경
    const timer = setTimeout(() => {
      setAnimateIndex(null);
    }, 600); // 0.6초 후 애니메이션 해제
    return () => clearTimeout(timer);
  }, [pageIndex]);

  return (
    <ContainerWrapper>
      <MultiPageContainer pageIndex={pageIndex} key={animateKey}>
        {pages.map((page, index) => (
          <div key={index} style={{ height: "100vh" }}>
            {page}
          </div>
        ))}
      </MultiPageContainer>
      <DotContainer>
        {pages.map((_, index) => (
          <Dot
            key={index}
            isActive={index === pageIndex}
            shouldAnimate={index === animateIndex}
          />
        ))}
      </DotContainer>
    </ContainerWrapper>
  );
};

export default Main;
