import React from "react";

const BodyTitle = ({settoggle, toggle}) => {
  return (
    <div>
      <div className="px-3 flex justify-between items-center my-7">
        <div className="text-2xl font-bold">Abailable PLayers</div>
        <div>
          <span onClick={()=>settoggle(true)} className={`btn ${toggle===true? "bg-amber-300":0}  hover:bg-yellow-100 rounded-l-xl`}>
            Abailable
          </span>
          <span onClick={()=>settoggle(false)} className={`btn ${toggle===false? "bg-amber-300":0}  hover:bg-yellow-100 rounded-r-xl`}>
            Selected <span>(o)</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default BodyTitle;
