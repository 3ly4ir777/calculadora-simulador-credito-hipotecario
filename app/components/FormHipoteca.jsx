'useclient';

import { useForm } from 'react-hook-form';

export default function ComprarCasa() {

  const {
    register,
    handleSubmit, formState: {errors},
  
  } = useForm();


  const onSubmit = (data) => {
    console.log("Datos del formulario", data);
  }

  return (
    <section>
        Formulario para Hipoteca
        <form onSubmit={handleSubmit(onSubmit)}
        className="max-w-3xl mx-auto grid gap-4 md:grid-cols-2">

          <label className="block mb-1 font-semibold text-gray-700">¿Cúanto Debes de tu crediito?</label> 
          <input type="number" 
          {...register('debeCredito', {required: "Este campo es obligatorio"})}placeholder="150000" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          


          
          />

          <label className="block mb-1 font-semibold text-gray-700">
            cuanto vale tu casas (MXN)

          </label>
          <input type="number" 
          {...register('valeCasa', {required: "que precio tiene tu casa"})}placeholder="30000" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"/>

          

          <label className="block mb-1 font-semibold text-gray-700">
            ¿cuanto tiempo necesitas para pagar? (años)
          </label>
          <select {...register('plazoHipoteca', {required: "Selecciona uncredito"})} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500">
            <option value="">Selecciona</option>
            <option value="20">20 años</option>
            <option value="12">15 años</option>
            <option value="5">5 años</option>
          </select>
        

          <button type="submit"
          className="cursor-pointer transition-all bg-blue-900 text-white px-6 py-2 rounded-lg border-blue-900">
            Calcular Credito
          </button>



        </form>

    </section>
);
}