import React from 'react'
import styles from './About.module.css'

import pic from '../assets/COD.jpeg'
import fifa from '../assets/FIFA.jpeg'
import fight from '../assets/Fight.jpeg'

function About() {

  return (

    <div
      className={`container-fluid ${styles.container}`}
      id='about'
    >

      {/* HEADING */}
      <h3 className={styles.heading}>
        Experience Next Level Gaming
      </h3>

      {/* CAROUSEL */}
      <div
        id="gamingCarousel"
        className={`carousel slide ${styles.carouselWrapper}`}
        data-bs-ride="carousel"
        data-bs-interval="2500"
      >

        {/* INDICATORS */}
        <div className="carousel-indicators">

          <button
            type="button"
            data-bs-target="#gamingCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>

          <button
            type="button"
            data-bs-target="#gamingCarousel"
            data-bs-slide-to="1"
          ></button>

          <button
            type="button"
            data-bs-target="#gamingCarousel"
            data-bs-slide-to="2"
          ></button>

        </div>

        {/* IMAGES */}
        <div className={`carousel-inner ${styles.carouselInner}`}>

          {/* IMAGE 1 */}
          <div className={`carousel-item active ${styles.carouselItem}`}>

            <img
              src={pic}
              className={`d-block w-100 ${styles.image}`}
              alt="COD"
            />

            <div className={styles.overlay}></div>

          </div>

          {/* IMAGE 2 */}
          <div className={`carousel-item ${styles.carouselItem}`}>

            <img
              src={fifa}
              className={`d-block w-100 ${styles.image}`}
              alt="FIFA"
            />

            <div className={styles.overlay}></div>

          </div>

          {/* IMAGE 3 */}
          <div className={`carousel-item ${styles.carouselItem}`}>

            <img
              src={fight}
              className={`d-block w-100 ${styles.image}`}
              alt="Fight"
            />

            <div className={styles.overlay}></div>

          </div>

        </div>

        {/* LEFT BUTTON */}
        <button
          className={`carousel-control-prev ${styles.controlBtn}`}
          type="button"
          data-bs-target="#gamingCarousel"
          data-bs-slide="prev"
        >

          <span
            className={`carousel-control-prev-icon ${styles.icon}`}
          ></span>

        </button>

        {/* RIGHT BUTTON */}
        <button
          className={`carousel-control-next ${styles.controlBtn}`}
          type="button"
          data-bs-target="#gamingCarousel"
          data-bs-slide="next"
        >

          <span
            className={`carousel-control-next-icon ${styles.icon}`}
          ></span>

        </button>

      </div>

    </div>
  )
}

export default About