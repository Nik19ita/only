import Circul from "./Components/Circul/Circul";
import Dates from "./Components/Dates/Dates";
import Paging from "./Components/Paging/Paging";
import SwipperWraper from "./Components/SwiperWraper/SwiperWraper";
import Title from "./Components/Title/Title";
import TwoLine from "./Components/TwoLine/TwoLine";

const App = () => {
  return (
    <>
      <TwoLine />
      <Title />
      <Paging />
      <Circul />
      <Dates />
      <SwipperWraper />
    </>
  );
};

export default App;
