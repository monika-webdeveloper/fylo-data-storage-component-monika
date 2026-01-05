// components
import BottomContainer from "./components/BottomContainer";
import TopContainer from "./components/TopContainer";
// import bgTablet from "./images/bg-mobile.png";
import bgDesktop from "./images/bg-desktop.png";

const App = () => {
  return (
    <main className='grid h-screen place-items-center bg-blue-950 md:relative md:overflow-hidden'>
      <div className='flex flex-col gap-4 xl:flex-row z-2'>
        <TopContainer />
        <BottomContainer />
      </div>
      <div className='invisible md:visible md:absolute md:top-[55%] lg:top-[50%]'>
        <img src={bgDesktop} alt='' />
      </div>
    </main>
  );
};
export default App;
