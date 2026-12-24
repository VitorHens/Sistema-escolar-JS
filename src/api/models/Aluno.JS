const ErrorResponse = require("../http/ErrorResponse.js");
module.exports = class Aluno{
 #alu_id;
 #alu_nome;
 #alu_status;

 get alu_nome(){
    return this.#alu_nome;
 }

 
 set alu_nome(value){
    if(typeof value !=="string"){
        throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "alu_nome deve ser uma string"
            });
    }

    const nome = value.trim();

    if(nome.length<3){
        throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "alu_nome Deve ter mais de 2 letras"
            });
    }
     this.#alu_nome = nome;
 }



 get alu_id(){
    return this.#alu_id;
 }

 set alu_id(value){

    const parsed = Number(value);

    if(!["number", "string"].includes(typeof value) || !Number.isSafeInteger(parsed)){
        throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "alu_id deve ser um numero inteiro"
            });
    }

    if(parsed <= 0){
        throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "alu_id deve ser maior que zero."
            });
    }
     this.#alu_id = parsed;
 }
 


 get alu_status(){
    return this.#alu_status;
 }
 set alu_status(value){
    if(value !== "ativo" && value !== "inativo" ){
        throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "alu_status deve ser ativo ou inativo"
            });
    }
    this.#alu_status = value;
 }

    toJSON() {
        return {
            alu_id: this.#alu_id,
            alu_nome: this.#alu_nome,
            alu_status: this.#alu_status
        };
    }
};
