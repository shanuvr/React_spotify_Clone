import { assets } from "../assets/assets";

export default function SideBar() {
  return (
    <div className="w-[20%] min-w-48 bg-[rgb(18,18,18)] h-full text-white p-4 ml-1.5 rounded-2xl overflow-y-auto">
    
      <div className="flex items-center justify-between mb-4">
        <p className="text-white font-semibold">Your Library</p>
        <img className="h-4 w-4 cursor-pointer" src={assets.plus_icon} alt="Add" />
      </div>

   
      <div className="p-4 bg-[rgb(36,36,36)] m-2 rounded-lg flex flex-col items-start gap-2">
        <h1 className="text-white font-semibold text-sm">Create your first playlist</h1>
        <p className="text-gray-400 text-xs">It's easy, we'll help you</p>
        <button className="bg-white text-black text-sm font-semibold rounded-full px-4 py-1 mt-2 hover:scale-105 transition">
          Create playlist
        </button>
      </div>

     
      <div className="p-4 bg-[rgb(36,36,36)] m-2 rounded-lg flex flex-col items-start gap-2">
        <h1 className="text-white font-semibold text-sm">Let's find some podcasts to follow</h1>
        <p className="text-gray-400 text-xs">We'll keep you updated on new episodes</p>
        <button className="bg-white text-black text-sm font-semibold rounded-full px-4 py-1 mt-2 hover:scale-105 transition">
          Browse podcasts
        </button>
      </div>
    </div>
  );
}
