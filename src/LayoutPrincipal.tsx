import React from 'react';
import type { ReactNode } from 'react'; // <-- ¡La solución!
// ...
// Importamos el CSS para darle un poco de estructura
import styles from './LayoutPrincipal.module.css'; // Debes crear este archivo CSS/module.css

// Definimos las props que recibirá: un hijo (para el formulario) y funciones de conmutación.
type LayoutProps = {
    children: ReactNode; // El formulario (Inicio de Sesión o Registro)
    modoLogin: boolean; // Para saber qué botón de abajo resaltar
    onSwitchToLogin: () => void;
    onSwitchToRegister: () => void;
}

const LayoutPrincipal: React.FC<LayoutProps> = ({ children, modoLogin, onSwitchToLogin, onSwitchToRegister }) => {
    return (
        <div className={styles.mainContainer}>
            
            {/* Contenido Principal Izquierda (simulado) */}
            <div className={styles.contentArea}>
                <h1>Bienvenido a Gabunni</h1>
                <p>Explora nuestros productos y servicios. Inicia sesión para guardar tus favoritos.</p>
                {/* Puedes añadir tu contenido aquí */}
            </div>

            {/* Área de Autenticación Derecha */}
            <div className={styles.authArea}>
                
                <div className={styles.authHeader}>
                    {/* Botones para conmutar entre Login y Registro */}
                    <button 
                        onClick={onSwitchToLogin}
                        className={`${styles.tabButton} ${modoLogin ? styles.active : ''}`}
                    >
                        Iniciar Sesión
                    </button>
                    <button 
                        onClick={onSwitchToRegister}
                        className={`${styles.tabButton} ${!modoLogin ? styles.active : ''}`}
                    >
                        Registro
                    </button>
                </div>

                {/* El children es el FormularioInicio o FormularioRegistro */}
                <div className={styles.formWrapper}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default LayoutPrincipal;