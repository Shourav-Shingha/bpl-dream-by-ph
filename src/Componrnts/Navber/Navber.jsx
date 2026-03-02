import React from "react";
import { AiFillDollarCircle } from "react-icons/ai";
import assets from '../../assets/logo.png'

const Navber = ({price}) => {
  return (
    <div>
      <div>
        <div className="navbar mb-10">
          <div className="flex-1">
            <a className="btn btn-ghost text-2xl"><img src={assets} /></a>
          </div>
          <div>
            <span className="flex items-center gap-1 ">
              <div className="text-xl text-black font-semibold">{price}</div>
              <div><AiFillDollarCircle className="text-amber-400 bg-black rounded-full w-5 h-5" /></div> 
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navber;
