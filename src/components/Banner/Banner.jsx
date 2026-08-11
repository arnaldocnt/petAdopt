import React, {useState} from 'react'

import garfieldImg from '../../assets/garfield.png';
import panteraImg from '../../assets/pantera.png';
import scoobyImg from '../../assets/scooby.png';
import thorImg from '../../assets/thor.png';

import styles from './Banner.module.scss';

export default function Banner() {
    const pets = [
        {
            id: 1,
            nome: 'Garfield',
            imagem: garfieldImg,
            descricao: 'Garfield é um gato independente mas carinhoso. Gosta de explorar e é muito curioso. Ideal para quem quer um companheiro aventureiro.'
        },
        {
            id: 2,
            nome: 'Pantera',
            imagem: panteraImg,
            descricao: 'Pantera é uma gatinha carinhosa e brincalhona. Ela adora carinho e é muito sociável com outros gatos. Procura uma família que lhe dê muito amor e atenção.'
        },
        {
            id: 3,
            nome: 'Scooby',
            imagem: scoobyImg,
            descricao: 'Scooby é um cão leal e protetor. Ama crianças e é muito obediente. Precisa de espaço para correr e brincar. Ideal para famílias ativas.'
        },
        {
            id: 4,
            nome: 'Thor',
            imagem: thorImg,
            descricao: 'Thor é um cão cheio de energia e lealdade. Adora brincar e estar perto da família, sempre demonstrando carinho e proteção. Procura um lar onde possa receber amor e ter bastante espaço para gastar sua energia.'
        }
    ];
    const [petSelecionado, setPetSelecionado] = useState(pets[0]);

    return (
        <section className={styles.section}>
            <div className={styles.conteudoPrincipal}>
                <div className={styles.texto}>
                    <h2 className={styles.titulo}>{petSelecionado.nome}</h2>
                    <p className={styles.descricao}>{petSelecionado.descricao}</p>
                </div>
                
                <img 
                    className={styles.fotoDestaque} 
                    src={petSelecionado.imagem} 
                    alt={petSelecionado.nome} 
                />
            </div>

            <article className={styles.galeriaPerfis}>
                {pets.map((pet) => (
                    <img 
                        key={pet.id}
                        className={`${styles.perfil} ${pet.id === petSelecionado.id ? styles.ativo : ''}`}
                        src={pet.imagem}
                        alt={pet.nome}
                        onClick={() => setPetSelecionado(pet)}
                    />
                ))}
            </article>
        </section>
    );
}
