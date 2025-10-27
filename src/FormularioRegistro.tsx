import React, { useState } from 'react';

interface FormData {
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export default function GabunniRegistro() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Limpiar error al escribir
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    // Validar nombre
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (formData.nombre.trim().length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
    }

    // Validar apellido
    if (!formData.apellido.trim()) {
      newErrors.apellido = 'El apellido es requerido';
    } else if (formData.apellido.trim().length < 2) {
      newErrors.apellido = 'El apellido debe tener al menos 2 caracteres';
    }

    // Validar teléfono
    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^[\d\s\+\-\(\)]+$/.test(formData.telefono)) {
      newErrors.telefono = 'El teléfono no es válido';
    }

    // Validar email
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }

    // Validar contraseña
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 8) {
      newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
    }

    // Validar confirmación de contraseña
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Debes confirmar la contraseña';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    // Validar términos
    if (!formData.terms) {
      alert('Debes aceptar los términos y condiciones');
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    console.log('Datos del formulario:', formData);
    alert('¡Registro exitoso! ✅');
  };

  const handleGoogleLogin = () => {
    console.log('Continuar con Google');
    alert('Funcionalidad de Google pendiente de implementar');
  };

  const handleBack = () => {
    console.log('Volver');
    alert('Volver a la página anterior');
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
              className="w-30 h-14 rounded-xl object-cover"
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
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Registro</h2>

        {/* Form Container */}
        <div className="space-y-4">
          {/* Nombre y Apellido */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="nombre" className="mb-1 text-gray-700 font-medium text-sm">
                Nombre
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className={`px-3 py-2 border rounded-lg focus:outline-none transition-colors text-black text-sm ${
                  errors.nombre ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-orange-500'
                }`}
              />
              {errors.nombre && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <span>⚠️</span> {errors.nombre}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <label htmlFor="apellido" className="mb-1 text-gray-700 font-medium text-sm">
                Apellido
              </label>
              <input
                type="text"
                id="apellido"
                name="apellido"
                value={formData.apellido}
                onChange={handleChange}
                className={`px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-black text-sm ${
                  errors.apellido ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.apellido && <span className="text-red-500 text-xs mt-1">{errors.apellido}</span>}
            </div>
          </div>

          {/* Teléfono y Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="telefono" className="mb-1 text-gray-700 font-medium text-sm">
                Número telefónico
              </label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className={`px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-black text-sm ${
                  errors.telefono ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.telefono && <span className="text-red-500 text-xs mt-1">{errors.telefono}</span>}
            </div>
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
                className={`px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-black text-sm ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email}</span>}
            </div>
          </div>

          {/* Contraseñas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                className={`px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-black text-sm ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password}</span>}
            </div>
            <div className="flex flex-col">
              <label htmlFor="confirmPassword" className="mb-1 text-gray-700 font-medium text-sm">
                Confirmar contraseña
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`px-3 py-2 border rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-black text-sm ${
                  errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.confirmPassword && <span className="text-red-500 text-xs mt-1">{errors.confirmPassword}</span>}
            </div>
          </div>

          {/* Términos y Condiciones */}
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              className="w-4 h-4 mt-1 cursor-pointer accent-orange-500"
            />
            <label htmlFor="terms" className="text-xs text-gray-700 cursor-pointer">
              He leído y acepto el{' '}
              <a href="#" className="text-orange-500 hover:underline">
                Aviso de Privacidad
              </a>{' '}
              y{' '}
              <a href="#" className="text-orange-500 hover:underline">
                Términos y Condiciones
              </a>
            </label>
          </div>

          {/* Botón Registrarse */}
          <button
            onClick={handleSubmit}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Registrarme
          </button>

          {/* Divider */}
          <div className="flex items-center">
            <div className="flex-1 border-t-2 border-orange-500"></div>
            <span className="px-3 text-gray-600 text-xs">Continuar con</span>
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
        </div>
      </div>
    </div>
  );
}