import React, { useState } from "react";
import Grid from "@mui/material/Grid2";
import RegisterStepOne from "@/components/Register/RegisterStepOne";
import RegisterStepTwo from "@/components/Register/RegisterStepTwo";
import { EmpresaData , UserData} from "@/types/register"



const Register: React.FC = () => {
  const [step, setStep] = useState(1);

  // Estado levantado
  const [empresaData, setEmpresaData] = useState<EmpresaData>({
    empresa: "",
    rfc: "",
    pais: "",
    ciudad: "",
    domicilio: "",
  });

  const [userData, setUserData] = useState<UserData>({
    nombre: "",
    email: "",
    telefono: "",
    pass: "",
    passVali: "",
    codigo: "",
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <>
      <Grid container className="w-full">
        {step === 1 && (
          <RegisterStepOne
            formData={empresaData}
            setFormData={setEmpresaData}
            onNext={nextStep}
          />
        )}
        {step === 2 && (
          <RegisterStepTwo
            formData={userData}
            setFormData={setUserData}
            onPrev={prevStep}
            onNext={nextStep}
          />
        )}
        {/* podrías agregar más pasos */}
      </Grid>
    </>
  );
};

export default Register;