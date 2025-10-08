"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const BDConnection = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const uri = "mongodb://localhost:27017/TSPro";
        if (!uri)
            throw new Error("uri is fot found");
        yield mongoose_1.default.connect(uri);
        console.log(`DB Connected Successfully `);
    }
    catch (error) {
        console.log(error.message);
        console.log("db connection failed");
        process.exit(1);
    }
});
BDConnection();
exports.default = BDConnection;
