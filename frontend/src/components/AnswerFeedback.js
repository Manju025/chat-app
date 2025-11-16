import { useState } from "react";
import {
  AiOutlineLike,
  AiOutlineDislike,
  AiFillDislike,
  AiFillLike,
} from "react-icons/ai";

const AnswerFeedback = (idx) => {
  const [likes, setLikes] = useState({});
  const [dislikes, setDislikes] = useState({});

  const like = (index) => {
    setLikes((prev) => {
      const newLikes = { ...prev, [index]: !prev[index] };
      if (dislikes[index]) {
        setDislikes((dprev) => ({ ...dprev, [index]: false }));
      }
      return newLikes;
    });
  };
  const disLike = (index) => {
    setDislikes((prev) => {
      const newDislikes = { ...prev, [index]: !prev[index] };
      if (likes[index]) {
        setLikes((lprev) => ({ ...lprev, [index]: false }));
      }
      return newDislikes;
    });
  };
  return (
    <div className="flex gap-3 mt-1 text-xl text-purple-900 dark:text-white">
      {!likes[idx] ? (
        <AiOutlineLike onClick={() => like(idx)} />
      ) : (
        <AiFillLike onClick={() => like(idx)} />
      )}
      {!dislikes[idx] ? (
        <AiOutlineDislike onClick={() => disLike(idx)} />
      ) : (
        <AiFillDislike onClick={() => disLike(idx)} />
      )}
    </div>
  );
};

export default AnswerFeedback;
