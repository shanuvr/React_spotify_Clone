import {assets} from "../assets/assets.js"
export default function Navbar(){
    return(
      <nav className="w-full h-16 bg-black flex justify-between pt-2.5 pb-2.5">
        <div className=" border-b-blue-400 flex w-64 gap-3.5">
            <img className="h-10 w-auto" src={assets.spotify_logo} alt="" srcset="" />
            <img className="h-10 w-auto" src={assets.home_icon} alt="" />
            <input type="text" />
            <img className="h-10 w-auto" src={assets.search_icon} alt="" />
        </div>
        <div className="border-b-blue-400">dsdsds</div>

      </nav>
    )
}