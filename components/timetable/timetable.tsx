import styles from './timetable.module.scss';

type TimeTableProps = {};

export default function TimeTable({}: TimeTableProps) {
  return (
    <div className={styles.container}>

      <div className={`${styles.column} ${styles.time}`}>
        <div>Jour</div>

        <div>8h15 - 9h15</div>
        <div>9h15 - 10h15</div>
        <div>10h30 - 11h30</div>
        <div>11h30 - 12h30</div>
        <div>12h30 - 14h00</div>
        <div>14h00 - 15h00</div>
        <div>15h00 - 16h00</div>
        <div>16h00 - 17h00</div>
        <div>17h00 - 18h00</div>
        <div>18h00 - 19h00</div>
        <div>19h00 - 20h00</div>
      </div>

      <div className={styles.column}>
        <div className={styles.day}>Lundi</div>

        <div className={`${styles.math} ${styles.double}`}>Maths</div>
        <div className={`${styles.english} ${styles.double}`}>Anglais</div>

        <div></div>

        <div className={styles.twoGroups}>
          <div></div>
          <div className={styles.si}>TP SI</div>
        </div>
        <div className={styles.twoGroups}>
          <div className={styles.english}>Anglais</div>
          <div className={styles.si}>TP SI</div>
        </div>
        <div className={styles.twoGroups}>
          <div className={styles.si}>TP SI</div>
          <div className={styles.english}>Anglais</div>
        </div>
        <div className={styles.twoGroups}>
          <div className={styles.si}>TP SI</div>
          <div></div>
        </div>

        <div></div>
        <div></div>
      </div>

      <div className={styles.column}>
        <div className={styles.day}>Mardi</div>

        <div className={`${styles.pc} ${styles.double}`}>Physique - Chimie</div>
        <div className={`${styles.math} ${styles.double}`}>Maths</div>

        <div></div>

        <div className={styles.threeGroups}>
          <div className={styles.itc}>TP Info</div>
          <div className={styles.info}>Option info</div>
          <div className={styles.itc}>TP Info</div>
        </div>
        <div className={styles.twoGroups}>
          <div className={styles.info}>Option info</div>
          <div></div>
        </div>
        <div className={`${styles.eps} ${styles.double}`}>EPS</div>

        <div></div>
        <div></div>
      </div>

      <div className={styles.column}>
        <div className={styles.day}>Mercredi</div>

        <div className={`${styles.pc} ${styles.double}`}>Physique - Chimie</div>
        <div className={styles.twoGroups}>
          <div className={styles.si}>TD SI</div>
          <div className={styles.pc}>PC</div>
        </div>
        <div className={styles.twoGroups}>
          <div className={styles.pc}>PC</div>
          <div className={styles.si}>TD SI</div>
        </div>

        <div></div>

        <div></div>
        <div className={styles.si}>SI</div>
        <div></div>
        <div></div>
        <div className={styles.twoGroups}>
          <div className={styles.info}>Option info (1 sem./3)</div>
          <div></div>
        </div>
        <div className={styles.twoGroups}>
          <div className={styles.info}>TP option info (1 sem./3)</div>
          <div></div>
        </div>
      </div>

      <div className={styles.column}>
        <div className={styles.day}>Jeudi</div>

        <div className={`${styles.math} ${styles.double}`}>Maths</div>
        <div className={styles.rabinage}>Rabinage</div>
        <div className={styles.pc}>PC</div>

        <div></div>

        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <div className={styles.column}>
        <div className={styles.day}>Vendredi</div>

        <div className={`${styles.french} ${styles.double}`}>Français</div>
        <div className={`${styles.math} ${styles.double}`}>Maths</div>

        <div></div>

        <div className={`${styles.twoGroups} ${styles.double}`}>
          <div className={styles.math}>TD Maths</div>
          <div className={styles.pc}>TP PC</div>
        </div>
        <div className={`${styles.twoGroups} ${styles.double}`}>
          <div className={styles.pc}>TP PC</div>
          <div className={styles.math}>TD Maths</div>
        </div>

        <div></div>
        <div></div>
      </div>

      <div className={styles.column}>
        <div className={styles.day}>Samedi</div>

        <div className={`${styles.math} ${styles.double}`}>Maths</div>
        <div className={styles.itc}>Info</div>
        <div className={styles.threeGroups}>
          <div></div>
          <div className={styles.itc}>TP Info</div>
          <div></div>
        </div>

        <div></div>

        <div className={`${styles.test} ${styles.quadruple}`}>DS</div>

        <div></div>
        <div></div>
      </div>

    </div>
  );
}
