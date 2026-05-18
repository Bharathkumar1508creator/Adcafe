import React from 'react'
import styles from './Hero.module.css'

function Hero() {

  return (

    <div className={`container-fluid ${styles.container}`} id='home'>

      <div className={`paracontainer ${styles.paracontainer}`}>

        <h4>
          <strong>
            Welcome to After Dark – The Gaming Café
          </strong>
        </h4>

        <p>
          <strong>
            Coimbatore’s ultimate gaming café for epic gameplay,
            delicious food, birthday parties, and late-night fun.
            Play with friends, celebrate special moments,
            and experience the perfect neon gaming vibe
            at After Dark. ⚡
          </strong>
        </p>

      </div>

      <div className={`subcontainer ${styles.subcontainer}`}>

        {/* MENU BUTTON */}
        <button
          className={`btn btn-outline-warning ${styles.bookbtn}`}
          onClick={() => window.location.href = "#menu"}
        >
          Menu
        </button>

        {/* GAMES BUTTON */}
        <button
          className={`btn btn-outline-light ${styles.gamesbtn}`}
          onClick={() => window.location.href = "#games"}
        >
          Explore Games
        </button>

        {/* CAKES BUTTON */}
        <button
          className={`btn btn-outline-light ${styles.gamesbtn}`}
          onClick={() => window.location.href = "#cakes"}
        >
          Explore Cakes
        </button>

      </div>

    </div>
  )
}

export default Hero