import type {Request, Response} from "express";
import categoryService from "./category.service.js";

/*
    lidar com HTTP
    Receber Request
    Devolver Response
    
*/

class CategoryController{

    public async create(request: Request, response: Response): Promise<Response> {
        //const name = request.body.name ?? null;
        const {name, description, active} = request.body ?? {};

        const category = await categoryService.create({
            name,
            description,
            active
        });

        return response.status(201).json(category);
    }

    public async findAll(request: Request, response: Response): Promise<Response> {
        const categories = await categoryService.findAll();

        return response.status(200).json(categories);
    }

    public async findById(request: Request, response: Response): Promise<Response> {
        const {id} = request.params;

        if(!id || typeof id !== "string") {
            return response.status(400).json({
                message: "Id inválido",
            });
        }

        const category = await categoryService.findById(id);

        return response.status(200).json(category);
    }

    public async update(request: Request, response: Response): Promise<Response> {
        const {id} = request.params;
        const {name, description, active} = request.body;
        //const teste = request.query.teste ?? = "NÃO FOI ENVIADO!";
        //console.log("VALOR DE TESTE: ", teste);

        if(!id || typeof id !== "string") {
            return response.status(400).json({
                message: "id inválido!"
            });
        }

        const category = await categoryService.update( id, {
            name,
            description,
            active
        });
        

        return response.status(200).json(category);
    }

    public async delete(request: Request, response: Response): Promise<Response> {
        const {id} = request.params;
       
        if(!id || typeof id !== "string") {
            return response.status(400).json({
                message: "id inválido!"
            });
        }
         await categoryService.delete(id);

        return response.status(200).json({
            message: "Categoria deletada com sucesso!"
        });

    }

}


export default new CategoryController();