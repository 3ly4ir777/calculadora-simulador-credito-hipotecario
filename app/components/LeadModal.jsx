'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import BarraProgreso from './BarraProgreso';

export default function LeadModal({ open, onClose }) {
    const { register, handleSubmit, reset } = useForm();
    const [ isSubmitted, setisSubmitted] = useState(false);
    const [ showProgress, setShowProgress] = useState(false);
    if(!open) return null;
    const onSubmit = (data) => {
        setisSubmitted(true);
        setTimeout(() => {
            setisSubmitted(false);
            reset();
            setShowProgress(true);       
        }, 2000);
    };

    if(showProgress) {
    return <BarraProgreso onFinish={() => {setShowProgress(false); onClose(); }} />;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-11/12 max-w-md relative">
                <button onClick={onclose}
                className="absolute top-2 right-2 text-gray-500 text-2x1">
                    &times;

                </button>
                <h2 className="text-x1 font-bold text-blue-900 mb-4 text-center" >
                    Déjanos tus datos y un asesor se pondra en contacto contigo
                </h2>

                {isSubmitted ? (
                    <p>
                        Gracias te contactaremos pronto...
                    </p>
                ) : (



                <form onSubmit={handleSubmit(onSubmit)}
                    className="grid gap-4">

                    <label className="block mb-1 font-semibold text-gray-700">Nombre Completo</label> 
                    <input type="text" 
                    {...register('NombreCompleto', {required: "Este campo es obligatorio"})}placeholder="Ej.Elías Náñez" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500">  
                    </input>

                    <label className="block mb-1 font-semibold text-gray-700">Correo Electronico</label> 
                    <input type="email" 
                    {...register('email', {required: "Este campo es obligatorio"})}placeholder="Ej.Elías Náñez" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500">  
                    </input>

                    <label className="block mb-1 font-semibold text-gray-700">Numero de Whatsapp</label> 
                    <input type="number" 
                    {...register('NumeroWhatss', {required: "Este campo es obligatorio"})}placeholder="Ej.Elías Náñez" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500">  
                    </input>

                    <button type="submit"
                    className="cursor-pointer transition-all bg-blue-900 text-white px-6 py-2 rounded-lg border-blue-900">
                        Estamos calculando tu credito
                    </button>

                </form>
                )}

            </div>
        </div>
    );
}

