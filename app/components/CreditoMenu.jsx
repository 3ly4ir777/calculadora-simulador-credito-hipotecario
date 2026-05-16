'use client';
import {useState} from 'react';
import {Home, Image, Repeat, DollarSign, Clock} from 'lucide-react';
import ComprarCasa from './FormComprarCasa';
import Hipoteca from './FormHipoteca';
import Liquidez from './FormLiquidez';
import Remodelar from './FormRemodelar';
import FormTerreno from './FormTerreno';
import ComprarCarro from './FormCarro';



export default function CreditoMenu() {
  const [selected, setSelected] = useState('Comprar');

  const opciones = [
    { id : 'Comprar', label: 'Comprar Casa', icon: Home, component: <ComprarCasa /> },
    { id : 'Hipoteca', label: 'Hipoteca', icon: Repeat, component: <Hipoteca /> },
    { id : 'Liquidez', label: 'Liquidez', icon: DollarSign, component: <Liquidez /> },
    { id : 'Remodelar', label: 'Remodelar', icon: Clock, component: <Remodelar /> },
    { id : 'Terreno', label: 'Comprar Terreno', icon: Image, component: <FormTerreno /> },
    { id : 'Carro', label: 'Comprar Carro', icon: Image, component: <ComprarCasa /> },
  ];

  const renderForm = () => {
    switch (selected) {
      case 'Comprar':
        return <ComprarCasa />;
      case 'Hipoteca':
        return <Hipoteca />;
      case 'Liquidez':
        return <Liquidez />;
      case 'Remodelar':
        return <Remodelar />;
      case 'Terreno':
        return <FormTerreno />;
      case 'Carro':
        return <ComprarCarro />;
      default:
        return null;
    }
  };

  return (
    <section className="max-w-5xl mx-auto nt-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-900 uppercase">
        tenemos estas opciones de credto para ti
      </h2>
      <div className="grid grid-cols-2 mb-8">
        {opciones.map((op) => (
          <button
            key={op.id}
            onClick={() => setSelected(op.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg 
            border-2 transition-all 
            ${ selected === op.id
              ? "bg-blue-900 text-white border-blue-900"
              : "bg-gray-300 text-gray-70 border-gray-200 hover:border-blue-300"             
              }                        
            `}>
            <div className="mb-2"><op.icon size={28}/></div>
            <div className="text-sm font-semibold"></div>          
           </button>))} 

      </div>

      <p className="text-center text-lg font-medium text-blue-600 mb-6">¿Como quieres calcular?</p>
              
      <div className="bg-white shadow-mb rounded-lg p-6">
        {renderForm()}
      </div>
      



    </section>
);
}