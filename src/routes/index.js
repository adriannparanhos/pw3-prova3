import express from "express";
import authRoutes from "./authRoutes.js";
import alunosRoutes from "./alunosRoutes.js";

const routes = (app) => {
    app.use(express.json());

    app.use((err, req, res, next) => {
        if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
            return res.status(400).json({ message: "JSON inválido no corpo da requisição!" });
        }
        next(err);
    });

    app.use(authRoutes);
    app.use(alunosRoutes);

    app.use((req, res) => {
        return res.status(404).json({ message: "Rota não encontrada!" });
    });
};

export default routes;
