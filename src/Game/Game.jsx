import React, { useState } from 'react'
import styles from './Game.module.css'

function Game(props) {

  const [liked, setLiked] = useState(false);

  function handleLike(){
    setLiked(!liked);
  }

  function handleBooking(){

    const message = `Hi After Dark Gaming Café, I want to book a Slot${props.name}. for this Game`;

    const whatsappURL =
      `https://wa.me/919566331868?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  }

  return (

    <div className={`card ${styles.card} ${styles[props.effect]}`} >

      {/* LIKE BUTTON */}

      <button 
        className={`${styles.likeBtn} ${liked ? styles.active : ""}`}
        onClick={handleLike}
      >
        {liked ? "❤️" : "🤍"}
      </button>

      {/* TITLE */}

      <h4>{props.name}</h4>

      {/* IMAGE */}

      <img src={props.image} alt={props.name} />

      {/* DESCRIPTION */}

      <p>{props.title}</p>

      {/* RATING */}

      <span>⭐ {props.rating}</span>

      {/* BOOK BUTTON */}

      <button 
        className={styles.bookBtn}
        onClick={handleBooking}
      >
        Book Now
      </button>

    </div>

  )
}

export default Game