import React from 'react'
import logoImg from '../../assets/Logo.png';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
        <img className={styles.img} src={logoImg} alt="" />
        <button className={styles.button}>Adote</button>
    </header>
  )
}
