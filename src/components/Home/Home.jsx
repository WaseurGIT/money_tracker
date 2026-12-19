import LeftSideBar from "../LeftSideBar/LeftSideBar";

const Home = () => {
  return (
    <div>
      <div className="flex items-center h-screen bg-gray-100">
        <LeftSideBar />
        <p className="text-2xl font-bold">Welcome to the Home Page</p>
      </div>
    </div>
  );
};

export default Home;
