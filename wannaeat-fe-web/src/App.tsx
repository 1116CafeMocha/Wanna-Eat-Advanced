import Router from "../src/routers/Router.tsx";
import Header from "./layouts/Header/Header.tsx";
import { createGlobalStyle } from "styled-components";
import theme from "@/styles/theme.ts";

export const GlobalStyle = createGlobalStyle`
  @font-face {
      font-family: 'Freesentation-5Medium';
      src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/2404@1.0/Freesentation-9Black.woff2') format('woff2');
      font-weight: 500;
      font-style: normal;
  }
 
  
  * {
    font-family: 'Freesentation-5Medium'; 
     margin: 0;
  }

  ::selection {
  background-color: ${theme.color.primary}; 
}

  width: 100%;
  height: 100%;
`;

const App = () => {
  return (
    <>
      <GlobalStyle />
      <Header />
      <Router />
    </>
  );
};

export default App;
