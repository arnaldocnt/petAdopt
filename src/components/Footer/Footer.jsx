import React from 'react'
import logoImg from '../../assets/Logo.png'
import facebook from '../../assets/facebook.png'
import instagram from '../../assets/instagram.png'

import styles from './Footer.module.scss'


export default function Footer() {
  return (
    <footer className={styles.Footer}>
      <section className={styles.topsection}>
        <img className={styles.img} src={logoImg} alt="" />
        <h2 className={styles.h2}>Nossa missão é conectar pets abandonados com famílias amorosas, transformando vidas através do amor incondicional.</h2>
        <section className={styles.icons}>
          <img src={facebook} alt="" />
          <img src={instagram} alt="" />
        </section>

      </section>
      <section className={styles.bottomsection}>
        <h2 className={styles.h2}>© 2026 PetAdopt. Desenvolvido com ❤️ para ajudar nossos amigos peludinhos.</h2>
      </section>
    </footer>
  );
}
