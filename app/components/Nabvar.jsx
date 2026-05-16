// export default function Navbar() {
//   return (
//     <nav className="bg-white p-4 shadow-md top-0 w-full z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4" >
//         <h1 className="text-2xl font-extrabold text-blue-900 tracking-tight">
//           Prestamos Lerdo
//         </h1>
//         <ul className="hidden md:flex gap-6 text-blue-900">
//           <li><a href="#inicio">Inicio</a></li>
//           <li><a href="#creditos">Créditos</a></li>
//           <li><a href="#simulador">Simulador</a></li>
//           <li><a href="#contacto">Contacto</a></li>
//         </ul>
//         <div className="">
//           <a href="/acceder" className="px-4 py-2 bg-blue-900 font-semibold rounded-lg">Acceder</a>
//           <a href="" className="px-4 py-2 bg-blue-900 font-semibold rounded-lg ml-4 text-white">Hablar con un asesor</a>
//         </div>
//       </div>
//     </nav>
//   );
// }

// //tarea hacerlo version mobile agregar boton hamburgesa y hacer 2que los botones sean hover (reacciona al pasar el mouse) ejemplos en ui verse y leer pagina react hook

'use client';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white p-4 shadow-md top-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-extrabold text-blue-900 tracking-tight">
          Prestamos Lerdo
        </h1>

        {/* Botón Hamburguesa (solo móvil) */}
        <button
          className="md:hidden flex flex-col w-6 h-6 justify-center items-center gap-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`w-6 h-0.5 bg-blue-900 transition-all ${isOpen ? 'rotate-45 translate-y-1' : ''}`} />
          <span className={`w-6 h-0.5 bg-blue-900 transition-all ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`w-6 h-0.5 bg-blue-900 transition-all ${isOpen ? '-rotate-45 -translate-y-1' : ''}`} />
        </button>

        {/* Menú Escritorio */}
        <ul className="hidden md:flex gap-6 text-blue-900">
          <li>
            <a href="#inicio" className="hover:text-blue-700 transition-colors duration-200">
              Inicio
            </a>
          </li>
          <li>
            <a href="#creditos" className="hover:text-blue-700 transition-colors duration-200">
              Créditos
            </a>
          </li>
          <li>
            <a href="#simulador" className="hover:text-blue-700 transition-colors duration-200">
              Simulador
            </a>
          </li>
          <li>
            <a href="#contacto" className="hover:text-blue-700 transition-colors duration-200">
              Contacto
            </a>
          </li>
        </ul>

        {/* Botones CTA */}
        <div className="hidden md:flex">
          <a
            href="/acceder"
            className="px-4 py-2 bg-blue-900 font-semibold rounded-lg text-white hover:bg-blue-700 transition-colors duration-200"
          >
            Acceder
          </a>
          <a
            href="#"
            className="px-4 py-2 bg-blue-900 font-semibold rounded-lg ml-4 text-white hover:bg-blue-700 transition-colors duration-200"
          >
            Hablar con un asesor
          </a>
        </div>
      </div>

      {/* Menú Móvil */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4">
          <ul className="flex flex-col gap-4 text-blue-900">
            <li>
              <a
                href="#inicio"
                className="block hover:text-blue-700 transition-colors duration-200 py-2"
                onClick={() => setIsOpen(false)}
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#creditos"
                className="block hover:text-blue-700 transition-colors duration-200 py-2"
                onClick={() => setIsOpen(false)}
              >
                Créditos
              </a>
            </li>
            <li>
              <a
                href="#simulador"
                className="block hover:text-blue-700 transition-colors duration-200 py-2"
                onClick={() => setIsOpen(false)}
              >
                Simulador
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                className="block hover:text-blue-700 transition-colors duration-200 py-2"
                onClick={() => setIsOpen(false)}
              >
                Contacto
              </a>
            </li>
          </ul>
          <div className="flex flex-col gap-2 mt-4">
            <a
              href="/acceder"
              className="px-4 py-2 bg-blue-900 font-semibold rounded-lg text-white text-center hover:bg-blue-700 transition-colors duration-200"
              onClick={() => setIsOpen(false)}
            >
              Acceder
            </a>
            <a
              href="#"
              className="px-4 py-2 bg-blue-900 font-semibold rounded-lg text-white text-center hover:bg-blue-700 transition-colors duration-200"
              onClick={() => setIsOpen(false)}
            >
              Hablar con un asesor
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}