/**
 * Composant qui affiche un titre dans un composant de type card.
 */

import { title_font } from '../../app/fonts';
import styles from './card.module.scss';

export default function CardTitle({ children }: { children: string }) {
  return (
    <h2 className={`${title_font.className} ${styles['card-title']}`}>
      {children}
    </h2>
  );
}
