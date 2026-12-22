/**
 * Ce fichier permet d'importer les polices utilisées dans le site,
 * et les exporte dans toute l'application.
 */

import { Noto_Serif, Noto_Sans } from 'next/font/google';

export const title_font = Noto_Serif({ subsets: ['latin'] });
export const main_font = Noto_Sans({ weight: '400', subsets: ['latin'] });
