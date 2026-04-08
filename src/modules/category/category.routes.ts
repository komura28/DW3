import {Router} from "express";
import categoryController from "./category.controller.js";

const categoryRoutes = Router();

categoryRoutes.post("/", categoryController.create);
categoryRoutes.get("/", categoryController.findAll);
/*
    Parâmetros de Rota vs Query Params
    Parâmetros de Rota -> Fazer parte da URL e identificar um recurso   
    Exemplo :
        -> get /categoria/1234
        -> request.params.id
    Query Params -> São usados para filtros e consultar opcionais  
    Exemplo: 
        -> get/categoria?produto=bebida&idade=18
        -> request.query.produto
*/
categoryRoutes.put("/:id", categoryController.update);

export default categoryRoutes;