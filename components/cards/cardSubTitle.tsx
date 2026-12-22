/**
 * Petit composant permettant d'afficher un petit titre dans une card.
 * Permet de faire office de sous-titre vis-à-vis du composant <cardTitle>
 */

import { title_font } from '../../app/fonts';
import styles from './card.module.scss';

export default function CardSubTitle({ children }: { children: string }) {
  return (
    <h3 className={`${title_font.className} ${styles['card-subtitle']}`}>
      {children}
    </h3>
  );
}
