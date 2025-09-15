import { Filme } from "@/types/types"
import styles from './Card.module.css'
import Link from "next/link";

type Props = {
    filme: Filme
}

const Card = ({ filme }: Props) => {
    const { id, title, poster_path, overview } = filme;
    const resume = overview?.length >= 100 ? overview.substring(0, 100) + '...' : overview;

    return (
        <div className={styles.card} key={id}>
            <Link href={`/filmes/${id}`}>
                <img className={styles.img} src={`${process.env.NEXT_PUBLIC_TMDB_IMG_URL}${poster_path}`} alt={`Poster do filme ${title}`} />
                <div className={styles.info}>
                    <h3 className={styles.title}>{title}</h3>
                    <p className={styles.text}>{resume}</p>
                </div>
            </Link>
        </div>
    )
}

export default Card;