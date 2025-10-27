import React, { useState } from 'react';

interface LoginData {
  email: string;
  password: string;
  remember: boolean;
}

export default function GabunniLogin() {
  const [formData, setFormData] = useState<LoginData>({
    email: '',
    password: '',
    remember: false,
  });

  const [errors, setErrors] = useState<Partial<LoginData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Limpiar error al escribir
    if (errors[name as keyof LoginData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginData> = {};

    // Validar email
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }

    // Validar contraseña
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }
    
    console.log('Datos de inicio de sesión:', formData);
    alert('¡Inicio de sesión exitoso! ✅');
  };

  const handleGoogleLogin = () => {
    console.log('Iniciar sesión con Google');
    alert('Funcionalidad de Google pendiente de implementar');
  };

  const handleBack = () => {
    console.log('Volver');
    alert('Volver a la página anterior');
  };

  const handleRegister = () => {
    console.log('Ir a registrarse');
    alert('Redirigir a página de registro');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-5">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl border-4 border-orange-500">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
          <div className="flex items-center gap-3">
            <img 
              src="/src/Img/Logo Gabunni.png" 
              alt="Gabunni Logo" 
              className="w-30 h-16 rounded-xl object-cover"
            />
            <div>
              <p className="text-orange-500 text-xs">Chapatas & Comida Rápida Saludable</p>
            </div>
          </div>
          <button
            onClick={handleBack}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors text-sm"
          >
            Volver
          </button>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Iniciar sesión</h2>

        {/* Form Container */}
        <div className="space-y-4">
          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="mb-1 text-gray-700 font-medium text-sm">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`px-3 py-2 border rounded-lg focus:outline-none transition-colors text-black text-sm ${
                errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-orange-500'
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.email}
              </p>
            )}
          </div>

          {/* Contraseña */}
          <div className="flex flex-col">
            <label htmlFor="password" className="mb-1 text-gray-700 font-medium text-sm">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`px-3 py-2 border rounded-lg focus:outline-none transition-colors text-black text-sm ${
                errors.password ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-orange-500'
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span> {errors.password}
              </p>
            )}
          </div>

          {/* Recordarme */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
              className="w-4 h-4 cursor-pointer accent-orange-500"
            />
            <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer">
              Recordarme
            </label>
          </div>

          {/* Botón Acceder */}
          <button
            onClick={handleSubmit}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Acceder
          </button>

          {/* Divider */}
          <div className="flex items-center">
            <div className="flex-1 border-t-2 border-orange-500"></div>
            <span className="px-3 text-gray-600 text-xs">Acceder con</span>
            <div className="flex-1 border-t-2 border-orange-500"></div>
          </div>

          {/* Google Button */}
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-white border-2 border-gray-300 hover:border-orange-500 py-2 rounded-lg flex items-center justify-center gap-2 transition-all hover:shadow-md"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-gray-700 text-sm">Google</span>
          </button>

          {/* Registro */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-700">
              No tienes cuenta?{' '}
              <button
                onClick={handleRegister}
                className="text-orange-500 hover:underline font-medium"
              >
                Registrarme
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}