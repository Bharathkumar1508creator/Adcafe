import React from 'react'
import Game from './Game';
import styles from './Game.module.css'

import PS5 from '../assets/PS5.jpeg'
import COD from '../assets/COD.jpeg'
import FIFA from '../assets/FIFA.jpeg'
import FIGHT from '../assets/Fight.jpeg'
import MTS from '../assets/Multiplesports.jpeg'
import PG from '../assets/PartyGames.jpeg'
import RC from '../assets/RC.jpeg'
import PC from '../assets/PC.jpeg'
import VR from '../assets/VRGames.jpeg'

function Gamelist() {

    const Games = [
        {
            name: "🎮 PS5 Gaming Stations",
            image: PS5,
            title: "Experience smooth console gaming with premium setup.",
            rating: "5"
        },
        {
            name: "🎮 FIFA / EA FC",
            image: FIFA,
            title: "Compete with friends in intense football battles.",
            rating: "5"
        },
        {
            name: "🔫 Call of Duty",
            image: COD,
            title: "High-intensity multiplayer combat experience with tactical gameplay.",
            rating: "5"
        },
        {
            name: "🏎️ Racing Games",
            image: RC,
            title: "Experience high-speed racing with thrilling tracks and realistic driving action.",
            rating: "5"
        },
        {
            name: "🕹️ Mortal Kombat / Tekken",
            image: FIGHT,
            title: "Challenge your friends in intense one-on-one fighting battles.",
            rating: "5"
        },
        {
            name: "⚽ Multiplayer Sports Games",
            image: MTS,
            title: "Enjoy competitive sports gaming with friends in exciting multiplayer matches.",
            rating: "5"
        },
        {
            name: "🧠 Board Games & Party Games",
            image: PG,
            title: "Relax, compete, and have fun with exciting party and strategy games.",
            rating: "5"
        },
        {
            name: "💻 PC Gaming",
            image: PC,
            title: "Experience high-performance gaming with immersive visuals and smooth gameplay.",
            rating: "5"
        },
        {
            name: "🥽 VR Gaming",
            image: VR,
            title: "Step into immersive virtual worlds with next-level interactive gaming experiences.",
            rating: "5"
        }
    ]

    const Glist = Games.map((g,index)=>
        <Game 
            key={index}
            name={g.name}
            title={g.title}
            image={g.image}
            rating={g.rating}
            effect={`effect${index+1}`}
        />
    )

    return (

        <section className={styles.mainSection} id="games">

            {/* TOP HEADING */}

            <div className={styles.headingSection}>

                <p className={styles.smallTitle}>
                    LEVEL UP YOUR EXPERIENCE
                </p>

                <h1>
                    Games We Have
                </h1>

                <p className={styles.mainDesc}>
                    Explore premium gaming zones with immersive experiences,
                    multiplayer action, and next-generation entertainment.
                </p>

            </div>

            {/* GAME GRID */}

            <div className={styles.gameRow}>
                {Glist}
            </div>

        </section>
    )
}

export default Gamelist