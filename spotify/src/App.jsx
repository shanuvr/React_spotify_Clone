import Navbar from "./context/NavBar";
import SideBar from "./context/sideBar";
import MainContents from "./context/mainHome";
import { albumsData } from "./assets/assets";
import Seprate from "./context/Seprate";
import { songsData } from "./assets/assets";
import Songs from "./context/songs";

function App() {
  return (
    <div className="h-screen bg-black flex flex-col">
    
      <Navbar />

  
      <div className="flex flex-1 overflow-hidden">
      
        <SideBar />

        
        <div className="flex-1 p-4 flex flex-col items-center gap-6 overflow-auto">
          
         
          <div className="flex  justify-center gap-4">
            {albumsData.map((item, index) => (
              <MainContents
                key={index}
                name={item.name}
                desc={item.desc}
                image={item.image}
              />
            ))}
          </div>

         
          <Seprate />
          <div className="flex flex-wrap  justify-center gap-4">
           {songsData.map((item, index) => (
  <Songs
    key={index}
    name={item.name}
    duration={item.duration}
    desc={item.desc}
    image={item.image}
  />
))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
