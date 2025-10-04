import { Paper } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import logo from "@/assets/dragon.png";

const Header = () => {
  const [fecha, setFecha] = useState<string | null>(null);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  useEffect(() => {
    const fetchDate = async () => {
      const fechaActual = new Date();
      const dia = fechaActual.getDate().toString().padStart(2, "0");
      const mes = (fechaActual.getMonth() + 1).toString().padStart(2, "0");
      const anio = fechaActual.getFullYear().toString();

      const fechaFormateada: string = `${dia}/${mes}/${anio}`;
      setFecha(fechaFormateada);
    };

    fetchDate();
  }, []);

  return (
    <>
      {!isAuthenticated &&
        <Paper className="uppercase font-bold text-black text-md p-3 bg-sec">
          <Grid container>
            <Grid
              container
              alignItems="center"
              justifyContent="center"
              size={{ xs: 2, md: 1 }}
              className="text-xl"
            >
               <img src={logo} alt="" width={40} />
            </Grid>
            <Grid
              container
              alignItems="center"
              size={{ xs: 6, md: 9 }}
            >
               {import.meta.env.VITE_APP_TITLE}

            </Grid>
            <Grid
              container
              alignItems="center"
              justifyContent="end"
              size={{ xs: 4, md: 2 }}
              className="text-end lg:text-center "
            >
              {fecha}
            </Grid>
          </Grid>
        </Paper>
      }
    </>
  );
};

export default Header;
