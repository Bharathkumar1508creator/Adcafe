import React, { useEffect, useState } from 'react'
import styles from './Navbar.module.css'
import img from '../assets/Logo.jpg'

function Navbar() {

  // ACTIVE NAV STATE
  const [active, setActive] = useState("home")

  // SCROLL ACTIVE SECTION
  useEffect(() => {

    function handleScroll() {

      const sections = [
        "home",
        "about",
        "games",
        "menu",
        "gallery",
        "contact"
      ]

      sections.forEach((id) => {

        const section = document.getElementById(id)

        if (section) {

          const top = section.getBoundingClientRect().top

          // SECTION ACTIVE RANGE
          if (top <= 150 && top >= -300) {

            setActive(id)
          }
        }
      })
    }

    // EVENT LISTENER
    window.addEventListener("scroll", handleScroll)

    // CLEANUP
    return () =>
      window.removeEventListener("scroll", handleScroll)

  }, [])

  // WHATSAPP FUNCTION
  function handleBooking() {

    const message =
      `Hi After Dark Gaming Café, I want to book a Slot in Your Cafe`

    const whatsappURL =
      `https://wa.me/919566331868?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, "_blank")
  }

  return (

    <div className='container-fluid p-0 sticky-top'>

      <header className='sticky-top'>

        <nav className={`navbar navbar-expand-lg ${styles.navbar}`}>

          <div className="container-fluid px-3">

            {/* LEFT SIDE */}
            <div className='d-flex align-items-center'>

              {/* LOGO */}
              <img
                src={img}
                alt="Logo"
                className={styles.logo}
              />

              {/* BRAND */}
              <a
                href="/"
                className={`navbar-brand ${styles.brand}`}
              >

                <strong>
                  <span className={styles.aft}>
                    After Dark
                  </span>

                  <span className={styles.cafe}>
                    Cafe
                  </span>
                </strong>

              </a>

            </div>

            {/* TOGGLER */}
            <button
              className={`navbar-toggler ms-auto ${styles.toggler}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbar-nav"
              aria-controls="navbar-nav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >

              <span className="navbar-toggler-icon"></span>

            </button>

            {/* NAV LINKS */}
            <div
              className="collapse navbar-collapse"
              id="navbar-nav"
            >

              <ul className="navbar-nav ms-auto align-items-lg-center">

                {/* HOME */}
                <li className="nav-item">

                  <a
                    href="#home"
                    className={`nav-link ${styles.navLink} ${active === "home" ? styles.activeNav : ""
                      }`}
                  >
                    Home
                  </a>

                </li>

                {/* ABOUT */}
                <li className="nav-item">

                  <a
                    href="#about"
                    className={`nav-link ${styles.navLink} ${active === "about" ? styles.activeNav : ""
                      }`}
                  >
                    About Us
                  </a>

                </li>

                {/* GAMES */}
                <li className="nav-item">

                  <a
                    href="#games"
                    className={`nav-link ${styles.navLink} ${active === "games" ? styles.activeNav : ""
                      }`}
                  >
                    Games
                  </a>

                </li>

                {/* MENU */}
                <li className="nav-item">

                  <a
                    href="#menu"
                    className={`nav-link ${styles.navLink} ${active === "menu" ? styles.activeNav : ""
                      }`}
                  >
                    Menu
                  </a>

                </li>

                {/* GALLERY */}
                <li className="nav-item">

                  <a
                    href="#gallery"
                    className={`nav-link ${styles.navLink} ${active === "gallery" ? styles.activeNav : ""
                      }`}
                  >
                    Gallery
                  </a>

                </li>

                {/* CONTACT */}
                <li className="nav-item">

                  <a
                    href="#contact"
                    className={`nav-link ${styles.navLink} ${active === "contact" ? styles.activeNav : ""
                      }`}
                  >
                    Contact
                  </a>

                </li>

              </ul>

              {/* BOOK BUTTON */}
              <button
                className={`btn mx-lg-5 mt-3 mt-lg-0 ${styles.bookBtn}`}
                type="button"
                onClick={handleBooking}
              >

                <a
                  href="#contact"
                  className={`text-decoration-none ${styles.bookLink}`}
                >
                  Book A Table
                </a>

              </button>

            </div>

          </div>

        </nav>

      </header>

    </div>
  )
}

export default Navbar