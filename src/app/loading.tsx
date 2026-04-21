import React from "react";
import { BounceLoader } from "react-spinners";

export default function loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-75 z-50">
      <BounceLoader
        color="#29d94e"
        loading
        size={100}
        speedMultiplier={2} 
      />
    </div>
  );
}
