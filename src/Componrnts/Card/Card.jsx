import React, { use } from "react";
import SinglePlayerCard from "../singlePlayerCard/singlePlayerCard";

const Card = ({ AllPlayersPromise,price,setprice }) => {
  const AllPlayers = use(AllPlayersPromise);

  return (
    <div className=" w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-5">
      {AllPlayers.map((player) => (
        <SinglePlayerCard 
          key={player.id} 
          player={player} 
          price= {price} 
          setprice={setprice}
        />
      ))}
    </div>
  );
};

export default Card;
