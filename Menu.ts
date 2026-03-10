import readlinesync = require("readline-sync")
import { colors } from "./scr/util/Colors";
import { Conta } from "./scr/model/Conta";
 


export function main(){
    let opcao: number;
    const conta: Conta = new Conta(1, 123, 1, "Adriana", 10000);
    conta.vizualizar();
    conta.sacar(10500);
    conta.vizualizar();
    conta.depositar(5000);
    conta.vizualizar();

    const conta2: Conta = new Conta(2, 3030, 2, "Daisy", 20000)
    conta2.vizualizar();
    conta2.sacar(10500);
    conta2.vizualizar();
    conta2.depositar(5000);
    conta2.vizualizar();

    while(true){
        console.log(colors.bg.black, colors.fg.yellow,)
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                BANCO DO BRAZIL COM Z                ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Conta                          ");
        console.log("            2 - Listar todas as Contas               ");
        console.log("            3 - Buscar Conta por Numero              ");
        console.log("            4 - Atualizar Dados da Conta             ");
        console.log("            5 - Apagar Conta                         ");
        console.log("            6 - Sacar                                ");
        console.log("            7 - Depositar                            ");
        console.log("            8 - Transferir valores entre Contas      ");
        console.log("            9 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", colors.reset);

        console.log("Entre com a opcao desejada: ");
        opcao = parseInt(readlinesync.question());

        if(opcao == 9){
            console.log(colors.fg.greenstrong, colors.bg.black, "\n Banco do Brazil - O seu futuro começa aqui!");
            sobre();
            console.log(colors.reset,"");
            process.exit(0);        
        }switch(opcao){
            case 1:
                console.log(colors.fg.whitestrong,"\n\nCriar Conta\n\n", colors.reset,)
                break;
            case 2: 
                console.log(colors.fg.whitestrong,"\n\nListar todas as Contas\n\n", colors.reset,);
                break;
            case 3:
                console.log(colors.fg.whitestrong,"\n\nConsultar Dados da Conta - por Numero\n\n", colors.reset,);
                break;
            case 4:
                console.log(colors.fg.whitestrong,"\n\nAtualizar Dados da Conta\n\n", colors.reset,);
                break;
            case 5:
                console.log(colors.fg.whitestrong,"\n\nApagar Conta\n\n", colors.reset,);
                break;
            case 6:
                console.log(colors.fg.whitestrong,"\n\nSaque\n\n", colors.reset,);
                break;
            case 7:
                console.log(colors.fg.whitestrong,"\n\nDeposito\n\n", colors.reset,);
                break;
            case 8:
                console.log(colors.fg.whitestrong,"\n\nTransferencia entre Contas\n\n", colors.reset,);
                break;
            default:
                console.log(colors.fg.whitestrong,"\n\nOpcao invalida\n\n", colors.reset,);

                keyPress()
                break;  

        }
    }

}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Gabriel Pereira");
    console.log("Generation Brasil - gabriel.rjed@outlook.com");
    console.log("https://github.com/gabrielrjed");
    console.log("*****************************************************");
}

export function keyPress(): void {
    console.log(colors.reset,"");
    console.log("\nPressione Enter para continuar...");
    readlinesync.prompt();}

main();