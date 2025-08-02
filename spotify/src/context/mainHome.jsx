import { albumsData, assets } from "../assets/assets"
export default function MainContents({ image, name, desc }) {
  return (
    <div className="min-w-[180px] p-2 px-3 rounded cursor-pointer text-white">
      <img src={image} alt={name} className="h-32 w-32 object-cover rounded" />
      <p className="font-bold mt-2 mb-1">{name}</p>
      <p className="text-sm">{desc}</p>
    </div>
  );
}
