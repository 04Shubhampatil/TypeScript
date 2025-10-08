"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
require("dotenv/config");
const cors_1 = __importDefault(require("cors"));
const db_1 = __importDefault(require("./utils/db"));
const app = (0, express_1.default)();
const port = process.env.PORT || 5500;
app.use((0, cors_1.default)({
    origin: process.env.HOST_URL || "*"
}));
app.get("/", (req, res) => (res.json({
    message: "hello",
    success: true
})));
app.listen(port, () => {
    (0, db_1.default)();
    console.log(`server running port ${port}`);
});
