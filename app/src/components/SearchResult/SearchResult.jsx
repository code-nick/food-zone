import React from "react";
import { BASE_URL } from "../../App";
import "../../App.css";

const SearchResult = ({ data }) => {
  return (
    <div className="bgImages">
      <div className="flex flex-wrap items-center justify-center p-14 mx-auto gap-6">
        {data?.map(({ name, image, text, price }) => (
          <div key={name} className=" bgUrl gap-4 items-center">
            <div className="w-60 ">
              <img src={BASE_URL + image} alt="" />
            </div>
            <div className="flex flex-col justify-end p-2 gap-4">
              <div className="flex flex-col w-full  justify-center text-left">
                <h2>{name}</h2>
                <p>{text}</p>
              </div>
              <div className="flex justify-end ">
                <button className="bg-[#FF4343] p-1 rounded-sm cursor-pointer">
                  ${price.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResult;
