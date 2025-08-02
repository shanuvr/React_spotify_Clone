import React from 'react';

function Songs({ name, desc, duration, image }) {
  return (
    <div className="min-w-[180px] max-w-[180px] p-2 px-3 rounded cursor-pointer text-white">
      <img src={image} className="h-32 w-32 object-cover rounded" alt={name} />
      <p className="font-bold mt-2 mb-1">{name}</p>
      <p className="text-sm">{desc}</p>
      <p>{duration}</p>
    </div>
  );
}

export default Songs;
