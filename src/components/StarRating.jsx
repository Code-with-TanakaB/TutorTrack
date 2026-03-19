import React, { useState } from 'react';
import { AiOutlineStar, AiFillStar } from 'react-icons/ai';

export const StarRating = ({ initialRating = 0, onRatingChange, readonly = false, size = 24 }) => {
  const [hoverRating, setHoverRating] = useState(0);
  const [rating, setRating] = useState(initialRating);

  const handleClick = (value) => {
    if (!readonly) {
      setRating(value);
      onRatingChange && onRatingChange(value);
    }
  };

  const displayRating = hoverRating || rating;

  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          className={`${displayRating >= star ? 'text-amber-500' : 'text-slate-300'} transition ${readonly ? 'cursor-default' : 'cursor-pointer hover:text-amber-400'}`}
          onClick={() => handleClick(star)}
          onMouseEnter={() => !readonly && setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          disabled={readonly}
        >
          {displayRating >= star ? (
            <AiFillStar size={size} />
          ) : (
            <AiOutlineStar size={size} />
          )}
        </button>
      ))}
      <span className="ml-1 text-xs font-medium text-slate-600">{displayRating}/5</span>
    </div>
  );
};
