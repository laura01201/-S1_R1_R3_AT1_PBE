import env from "./config/env.js";
import app from "./app.js";

app.listen(env.port, () => {
  console.log(`Servidor rodando na porta ${env.port}`);
});

// ele roda o servidor, é o primeiro a ser chamado

//  SERVE -> APP (ROTAS) -> ROUTES -> CONTROLLER -> SERVICE -> REPOSITORY
//                                                      |
//                                                    MODEL
