import React, { useState } from "react";
import { Container, Card, CardContent, TextField, InputAdornment, IconButton, Button } from "@mui/material";
import Grid from "@mui/material/Grid2";
import LoadingButton from "@mui/lab/LoadingButton";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { UserData} from "@/types/register"

interface StepTwoProps {
  formData: UserData;
  setFormData: React.Dispatch<React.SetStateAction<UserData>>;
  onPrev: () => void;
  onNext: () => void;
}

const StepTwo: React.FC<StepTwoProps> = ({ formData, setFormData, onPrev, onNext }) => {

  const [loading, setLoading] = useState<boolean>(false);

  const isButtonDisabled =
    !formData.nombre ||
    !formData.email ||
    !formData.telefono ||
    !formData.pass ||
    !formData.codigo;

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showPassword2, setShowPassword2] = useState<boolean>(false);

  const handleChange = (field: keyof UserData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validar = () => {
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
                <div>Datos de Usuario</div>
              </Grid>

              <Grid size={11}>
                <TextField
                  id="nombre"
                  color="extra"
                  label="nombre"
                  fullWidth
                  margin="normal"
                  value={formData.nombre}
                  onChange={(e) => handleChange("nombre", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="email"
                  color="extra"
                  label="email"
                  fullWidth
                  margin="normal"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="telefono"
                  color="extra"
                  label="telefono"
                  fullWidth
                  margin="normal"
                  value={formData.telefono}
                  onChange={(e) => handleChange("telefono", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="pass"
                  color="extra"
                  type={showPassword ? "text" : "password"}
                  label="Contraseña"
                  fullWidth
                  margin="normal"
                   onChange={(e) => handleChange("pass", e.target.value)}
                  slotProps={{
                    htmlInput: { maxLength: 90 },
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>

               <Grid size={11}>
                <TextField
                  id="passVali"
                  color="extra"
                  type={showPassword2 ? "text" : "password"}
                  label="Confirmar Contraseña"
                  fullWidth
                  margin="normal"
                   onChange={(e) => handleChange("passVali", e.target.value)}
                  slotProps={{
                    htmlInput: { maxLength: 90 },
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword2(!showPassword2)}
                          >
                            {showPassword2 ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>

              <Grid size={11}>
                <TextField
                  id="codigo"
                  color="extra"
                  label="codigo"
                  fullWidth
                  margin="normal"
                  value={formData.codigo}
                  onChange={(e) => handleChange("codigo", e.target.value)}
                  maxLength={30}
                />
              </Grid>

              <Grid size={11}>
                <div className="mt-6 flex justify-between">
                  <Button onClick={onPrev} color="extra" variant="outlined">
                    Regresar
                  </Button>
                  <LoadingButton
                    id="next"
                    loading={loading}
                    variant="outlined"
                    loadingIndicator="Validando…"
                    disabled={isButtonDisabled}
                    onClick={validar}
                    color="extra"
                  >
                    Registrarse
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

export default StepTwo;
