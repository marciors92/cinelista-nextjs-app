import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from "./DetalheFilme.module.css"
import { getMovieDetails } from '@/lib/api/tmdb';

type Props = {
    params: Promise<{
        id: number;
    }>
}

const DetalheFilme = async ({ params }: Props) => {
    const { id } = await params;
    //Fazer chamada da API
    const details = await getMovieDetails(id);

    if (!details)
        return notFound();

    const { title, poster_path, overview } = details;

    return (
        <div className={styles.detalhes}>
            <div className={styles.detalhes_container}>
                <Link className={styles.detalhes_voltar} href="/">Voltar</Link>
                <section>
                    <figure>
                        <img
                            className={styles.detalhes_image}
                            src={`${process.env.NEXT_PUBLIC_TMDB_API_IMG_URL}${poster_path}`}
                            alt={`Cartaz do filme: ${title}`}
                        />
                    </figure>
                    <article className={styles.detalhes__info}>
                        <h2>{title}</h2>
                        <p>{overview}</p>
                    </article>
                </section>
            </div>
        </div>
    );
};

export default DetalheFilme;