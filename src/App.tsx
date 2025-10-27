import React, { useState } from 'react';

import LayoutPrincipal from './LayoutPrincipal'; 
import FormularioRegistro from './FormularioRegistro'; 
import FormularioInicio from './FormularioInicio'; 

// [IMPORTANTE]: Importamos los estilos de la pantalla de bienvenida
import styles from './LayoutPrincipal.module.css'; 

// Definimos los modos posibles de la vista
type ViewMode = 'welcome' | 'login' | 'register';

function App() {
  // Estado principal: controla si estamos en bienvenida, login o registro
  const [vistaActual, setVistaActual] = useState<ViewMode>('welcome'); 
  
  // Estado secundario: true = login, false = register. Se usa para las pestañas del Layout.
  const modoLogin = vistaActual === 'login'; 

  // Funciones para cambiar el modo de la aplicación
  const handleSwitchToLogin = () => {
    setVistaActual('login');
  };

  const handleSwitchToRegister = () => {
    setVistaActual('register');
  };

  // --- Renderizado Condicional del Formulario ---
  let FormularioActual;
  if (vistaActual === 'login') {
    FormularioActual = <FormularioInicio />;
  } else if (vistaActual === 'register') {
    FormularioActual = <FormularioRegistro />; 
  }

  // --- Renderizado de la Vista Principal ---
  if (vistaActual === 'welcome') {
    return (
      // [CORREGIDO]: Usamos el objeto 'styles' importado para aplicar las clases CSS
      <div className={styles.welcomeContainer}>
        <h1>Bienvenido a Gabunni</h1>
        <p>Selecciona una opción para continuar.</p>
        
        <div className={styles.buttonGroup}>
          <button 
            onClick={handleSwitchToLogin}
            className={styles.mainButton}
          >
            Iniciar Sesión
          </button>
          
          <button 
            onClick={handleSwitchToRegister}
            className={styles.mainButton}
          >
            Registro
          </button>
        </div>
      </div>
    );
  }

  // Si no es 'welcome', se renderiza el LayoutPrincipal con los formularios
  return (
    <LayoutPrincipal 
      modoLogin={modoLogin}
      onSwitchToLogin={handleSwitchToLogin}
      onSwitchToRegister={handleSwitchToRegister}
    >
      {FormularioActual}
    </LayoutPrincipal>
  );
}

export default App;