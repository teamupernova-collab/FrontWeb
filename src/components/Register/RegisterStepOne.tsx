import React, { useState } from "react";
import { Container, Card, CardContent, TextField } from "@mui/material";
import Grid from "@mui/material/Grid2";
import LoadingButton from "@mui/lab/LoadingButton";
import { EmpresaData} from "@/types/register"

interface StepOneProps {
  formData: EmpresaData;
  setFormData: React.Dispatch<React.SetStateAction<EmpresaData>>;
  onNext: () => void;
}

const StepOne: React.FC<StepOneProps> = ({ formData, setFormData, onNext }) => {

  const [loading, setLoading] = useState<boolean>(false);

  const isButtonDisabled =
    !formData.empresa ||
    !formData.rfc ||
    !formData.pais ||
    !formData.ciudad ||
    !formData.domicilio;

  const handleChange = (field: keyof EmpresaData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validarEmpresa = () => {
    setLoading(true);
    onNext();
    setLoading(false);
  };

  return (
    <>
      <Container className="flex justify-center items-center">
        <Card className="my-3 w-full md:w-2/4" sx={{ borderRadius: "1rem" }}>
          <CardContent>
            <Grid container alignItems="center" justifyContent="center">
              <Grid>
                <h1 className="uppercase text-2xl font-bold">Registro</h1>
                <div>Datos de la empresa</div>
              </Grid>

              <Grid size={11}>
                <TextField
                  id="empresa"
                  color="extra"
                  label="Empresa"
                  fullWidth
                  margin="normal"
                  value={formData.empresa}
                  onChange={(e) => handleChange("empresa", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="rfc"
                  color="extra"
                  label="RFC"
                  fullWidth
                  margin="normal"
                  value={formData.rfc}
                  onChange={(e) => handleChange("rfc", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="pais"
                  color="extra"
                  label="País"
                  fullWidth
                  margin="normal"
                  value={formData.pais}
                  onChange={(e) => handleChange("pais", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="ciudad"
                  color="extra"
                  label="Ciudad"
                  fullWidth
                  margin="normal"
                  value={formData.ciudad}
                  onChange={(e) => handleChange("ciudad", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="domicilio"
                  color="extra"
                  label="Domicilio"
                  fullWidth
                  margin="normal"
                  value={formData.domicilio}
                  onChange={(e) => handleChange("domicilio", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <div className="mt-6 flex justify-end">
                  <LoadingButton
                    id="next"
                    loading={loading}
                    variant="outlined"
                    loadingIndicator="Validando…"
                    disabled={isButtonDisabled}
                    onClick={validarEmpresa}
                    color="extra"
                  >
                    Siguiente
                  </LoadingButton>
                </div>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default StepOne;
