import { Link } from 'react-router-dom';
import styles from './BarraSuperior.module.css'
export default function BarraSuperior() {
    return (
        <div className={styles.barrasuperior}>
          <Link  to="/juve"> <b>¿Tienes RUC 20?</b> Obtén crédito para la compra de tus materiales... <b className={styles.mensaje}>¡Solicítalo Aquí!</b></Link>  
        </div >
    );
}; 