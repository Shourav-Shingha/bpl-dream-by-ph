import React, { Suspense } from "react";
import Card from "../Card/Card";
const AllPlayersPromise = fetch("/Players.json")
  .then((res) => res.json());
const AvailablePlayers = ({price,setprice}) => {
  
  return (
    <div >
      <Suspense fallback={<span className="loading loading-spinner loading-2xl w-20 h-20 text-center"></span>}>
        <Card  
        AllPlayersPromise={AllPlayersPromise}
        price= {price} setprice={setprice}
        ></Card>
      </Suspense>
    </div>
  );
};

export default AvailablePlayers;