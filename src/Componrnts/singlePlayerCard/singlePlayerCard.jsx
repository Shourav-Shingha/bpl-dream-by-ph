import React, { useState } from "react";
import { IoFlag } from "react-icons/io5";
import { MdOutlineStarHalf } from "react-icons/md";
import PerchageAlart from "../PerchageAlart/PerchageAlart";
import PriceAlart from "../PerchageAlart/PriceAlart";

const SinglePlayerCard = ({ player, price, setprice }) => {
  const {
    name,
    image,
    world_rank: rank,
    country,
    batting_style: battingStyle,
    bowling_style: bowlingStyle,
    price_usd: playerPrice,
    role,
    rating,
  } = player;
  const [btnState, setbtnState] = useState(false);
  const [alart, setalart] = useState(false);
  const[priceAlart,setpriceAlart]=useState(false)

  const handelJoin = () => {
    const currentPrice = Number(price);
  const playerCost = Number(playerPrice);
    if (currentPrice < playerCost) {
      setpriceAlart(true);
      setTimeout(() => {
        setpriceAlart(false);
      }, 2000);
    } else {
      setbtnState(true);
      setprice(Number(price) - Number(playerPrice));
      setalart(true);
      setTimeout(() => {
        setalart(false);
      }, 2000);
    }
  };

  return (
    <div>
        
      <div className="card w-96 md:w-auto shadow-gray-300 shadow-2xl p-7">
        {priceAlart && (
          <div className="absolute bottom-40 left-3.5 w-full z-50 px-2 mx-auto">
          <PriceAlart></PriceAlart>
          </div>
        )}
        {alart && (
          <div className="absolute bottom-40 left-0 w-full z-50 px-2">
            <PerchageAlart></PerchageAlart>
          </div>
        )}
        <figure>
          <img src={image} alt={name} className="h-48 w-96 object-cover" />
        </figure>

        <div className="card-body p-0">
          <h2 className="card-title justify-between text-2xl">
            {name}
            <div className="text-lg"> World Rank: {rank}</div>
          </h2>

          <div className="border-b border-gray-300 pb-3">
            <p className="flex justify-between w-full">
              <span className="font-semibold flex items-center gap-2">
                <IoFlag className="text-gray-400 text-xl" /> Country: {country}
              </span>
              <span className="font-semibold flex gap-2 items-center">
                <MdOutlineStarHalf className="text-yellow-500 text-xl" />{" "}
                Rating: {rating}
              </span>
            </p>
          </div>

          <span className="font-semibold">Role: {role}</span>
          <p>
            <span className="font-semibold">Batting Style: {battingStyle}</span>
          </p>
          <p>
            <span className="font-semibold">Bowling Style: {bowlingStyle}</span>
          </p>

          <p className="flex justify-between items-center">
            <span className="font-semibold">Price: {playerPrice}</span>
            <button
              onClick={handelJoin}
              className={`btn font-semibold ${btnState ? "btn-disabled bg-gray-300" : ""}`}
              disabled={btnState}
            >
              {btnState ? "Unavailable" : "Join Team"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SinglePlayerCard;
