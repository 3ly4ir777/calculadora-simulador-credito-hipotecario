'use client'

export default function BarraPogreso ({onFinish}) { 
    return (
        <div className="fixed inset-0 flex item-center justify-center bg-white z-50">
            <div className="max-w-md w-full text-center px-6">
                <h2 className="text-2xl font-semibold text-blue-900 mb-4">
                    Procesando tu solicitud...
                </h2>
                <div className="w-full bg-blue-500 rounded-full h-4 mb-4">
                    <div className="bg-blue-950 h-4 rounded-full transition-all duration-700 ease-out" style={{width: "80%"}} >
                    </div>
                </div>
                <p className="text-gray-700 mb-6">
                    Tu informacion se ha enviado correctamente
                    <br />
                    En breve uno de nuestros asesores se pondra en contacto contigo para validar tus datos
                </p>
                <button onClick={onFinish}
                className="bg-blue-900 text-white px-6 py-2 rounded-lg">
                    Finalizar
                </button>
            </div>
          
        </div>
        
    )
}  
