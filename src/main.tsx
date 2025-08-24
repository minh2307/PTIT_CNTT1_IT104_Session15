import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import ListPost from "./compnents/Exersice06/ListPost";
import Clock from "./compnents/Clock";
import Count from "./compnents/Count";
// import HeadStudent from "./compnents/Exersice05/HeadStudent";
// import SortSearch from "./compnents/Exersice05/SortSearch";
// import TableListStudent from "./compnents/Exersice05/TableListStudent";
// import Pagination from "./compnents/Exersice05/Pagination";
// import Exsersice01 from "./compnents/Exsersice01.tsx";
// import Exersice02 from "./compnents/Exersice02.tsx";
// import Exersice03 from "./compnents/Exersice03.tsx";
// import Exersice04 from "./compnents/Exersice04.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Bài01
    <Exsersice01 />
    {/* Bài02 */}
    {/* <Exersice02 /> */}
    {/* Bài03 */}
    {/* <Exersice03 /> */}
    {/* Bài04 */}
    {/* <Exersice04 />  */}
    {/* Bài05 */}
    {/* <HeadStudent></HeadStudent>
    <SortSearch></SortSearch>
    <TableListStudent></TableListStudent>
    <Pagination></Pagination> */}
    {/* Bài06 */}
    {/* <ListPost></ListPost> */}
    {/* Bài07 */}
    {/* <Clock></Clock> */}
    {/* Bài08 */}
    <Count></Count>
  </StrictMode>
);
