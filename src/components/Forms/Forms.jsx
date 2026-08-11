import React from 'react';
import styles from './Forms.module.scss';

export default function Forms() {
  return (
    <section className={styles.section}>
      <h2>Pronto para transformar uma vida?</h2>
      <h3>Junte-se a centenas de famílias que já encontraram seus melhores amigos através do PetAdopt.</h3>

      <form className={styles.Forms} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.div}>
          <label htmlFor="nome">Nome:</label>
          <input id="nome" className={styles.campo} type="text" placeholder="Escreva seu nome" />
        </div>

        <div className={styles.div}>
          <label htmlFor="telefone">Telefone:</label>
          <input id="telefone" className={styles.campo} type="tel" placeholder="(xx) xxxxx-xxxx" />
        </div>

        <div className={styles.div}>
          <label htmlFor="email">E-mail:</label>
          <input id="email" className={styles.campo} type="email" placeholder="seuemail@exemplo.com" />
        </div>

        <div className={`${styles.div} ${styles.radioGroup}`}>
          <label>Animal escolhido:</label>
          <div className={styles.options}>
            <label htmlFor="cachorro">
              <input type="radio" name="animais" id="cachorro" value="cachorro" defaultChecked />
              Cachorro
            </label>
            <label htmlFor="gato">
              <input type="radio" name="animais" id="gato" value="gato" />
              Gato
            </label>
          </div>
        </div>

        <div className={styles.div}>
          <label htmlFor="nomeAnimal">Nome do Animal:</label>
          <input id="nomeAnimal" className={styles.campo} type="text" placeholder="Escreva o nome do animal que você quer adotar" />
        </div>

        <button type="submit" className={styles.btnSubmit}>
          Comece Sua Jornada
        </button>
      </form>
    </section>
  );
}