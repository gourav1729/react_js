import { useState } from "react";

// let [isLiked, setisLiked] = useState(false);

function LikeButton() {
  let [isLiked, setisLiked] = useState(false);
  let [click, setClick] = useState(0);

  // 0 1 2 3
  // F T F T

  let toogleLike = () => {
    // let newValue = !isLiked;
    setisLiked(!isLiked);
    setClick(click + 1);
    console.log(click);

    // console.log(newValue)

    // console.log("Like button is toogled")
  };

  // let clicked = () => {

  //     console.log("Clicked")
  // }

  let likeStyle = { color: "red" };

  return (
    <>
      <p>CLICK : {click}</p>
      <p onClick={toogleLike}>
        {isLiked.toString()}
        {isLiked ? (
          <i class="fa-solid fa-heart" style={likeStyle}></i>
        ) : (
          <i class="fa-regular fa-heart"></i>
        )}
      </p>
    </>
  );
}

export default LikeButton;
