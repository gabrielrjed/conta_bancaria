import readlinesync = require("readline-sync")
import { colors } from "./scr/util/Colors";
import { Conta } from "./scr/model/Conta";
import { ContaCorrente } from "./scr/model/ContaCorrente";
import { ContaPoupanca } from "./scr/model/ContaPoupanca";
import { ContaController } from "./scr/Controller/ContaController";
 


export function main(){
    let contas: ContaController = new ContaController();
    let opcao, numero, agencia, tipo, saldo, limite, aniversario, valor, numeroDestino: number;
    let titular: string;
    const tiposContas = ["Conta Corrente", "Conta Poupança"];
    
    //const conta: Conta = new Conta(1, 123, 1, "Adriana", 10000);
    //conta.visualizar();
    //conta.sacar(10500);
    //conta.visualizar();
    //conta.depositar(5000);
    //conta.visualizar();

    //const conta2: Conta = new Conta(2, 3030, 2, "Daisy", 20000)
    //conta2.visualizar();
    //conta2.sacar(10500);
    //conta2.visualizar();
    //conta2.depositar(5000);
    //conta2.visualizar();

    //const contacorrente: ContaCorrente = new ContaCorrente(2, 123, 1, "Mariana", 15000, 1000);
    //contacorrente.visualizar();
    //contacorrente.sacar(2000);
    //contacorrente.visualizar();
    //contacorrente.depositar(1000);
    //contacorrente.visualizar();

    //const contapoupanca: ContaPoupanca = new ContaPoupanca(3, 123, 2, "Victor", 1000, 10);
    //contapoupanca.visualizar();
    //contapoupanca.sacar(200);
    //contapoupanca.visualizar();
    //contapoupanca.depositar(1000);
    //contapoupanca.visualizar();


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
                keyPress();
                console.log("Digite o numero da agencia: ");
                agencia = readlinesync.questionInt("");
                console.log("Digite o nome do titular: ");
                titular = readlinesync.question("");
                console.log("Digite o tipo da conta: ");
                tipo = readlinesync.keyInSelect(tiposContas, "", {cancel: false}) + 1;
                console.log("Digite o saldo da conta: ");
                saldo = readlinesync.questionFloat("");
                
                switch(tipo){
                    case 1:
                        console.log("Digite o limite da conta: ");
                        limite = readlinesync.questionFloat("");
                        contas.cadastrar(
                            new ContaCorrente(contas.gerarNumero(), agencia, tipo, titular, saldo, limite)
                        );
                break;
                    case 2:
                        console.log("Digite o dia do aniversario da Conta Poupança: ");
                        aniversario = readlinesync.questionInt("");
                        contas.cadastrar(new ContaCorrente(contas.gerarNumero(), agencia, tipo, titular, saldo, aniversario));
                        break;
                }
                

                keyPress();
                break;
            case 2: 
                console.log(colors.fg.whitestrong,"\n\nListar todas as Contas\n\n", colors.reset,);
                contas.listarTodas();
                keyPress();
                break;
            case 3:
                console.log(colors.fg.whitestrong,"\n\nConsultar Dados da Conta - por Numero\n\n", colors.reset,);
                console.log("Digite o numero da conta: ");
                numero = readlinesync.questionInt("");
                contas.procurarPorNumero(numero);
                keyPress();
                break;
            case 4:
                console.log(colors.fg.whitestrong,"\n\nAtualizar Dados da Conta\n\n", colors.reset,);

                console.log("Digite o numero da conta: ");
                numero = readlinesync.questionInt("");

                let conta = contas.buscarNoArray(numero);
                if(conta != null){
                    console.log("Digite o numero da agencia: ");
                    agencia = readlinesync.questionInt("");

                    console.log("Digite o nome do titular: ");
                    titular = readlinesync.question(""); 

                    tipo = conta.tipo;

                    console.log("\nDigite o saldo da conta: ");
                    saldo = readlinesync.questionFloat("");

                    switch(tipo){
                        case 1:
                            console.log("Digite o limite da conta: ");
                            limite = readlinesync.questionFloat("");
                            contas.atualizar(new ContaCorrente(numero, agencia, tipo, titular, saldo, limite));
                            break;
                        case 2:
                            console.log("Digite o dia do aniversario da Conta Poupança: ");
                            aniversario = readlinesync.questionInt("");
                            contas.atualizar(new ContaPoupanca(numero, agencia, tipo, titular, saldo, aniversario));
                            break;
                    }

                }else
                    console.log(colors.fg.red,"\nA Conta numero:" + numero + "não foi encontrada!", colors.reset);
                keyPress();
                break;
            case 5:
                console.log(colors.fg.whitestrong,"\n\nApagar Conta\n\n", colors.reset,);

                console.log("Digite o numero da conta: ");
                numero = readlinesync.questionInt("");
                contas.deletar(numero);
                keyPress()
                break;
            case 6:
                console.log(colors.fg.whitestrong,"\n\nSaque\n\n", colors.reset,);

                console.log("Digite o numero da conta: ")
                numero = readlinesync.questionInt("");

                console.log("\nDigite o valor a ser sacado: ")
                valor = readlinesync.questionFloat("");

                contas.sacar(numero, valor);
                
                keyPress()
                break;
            case 7:
                console.log(colors.fg.whitestrong,"\n\nDeposito\n\n", colors.reset,);

                console.log("Digite o numero da conta: ")
                numero = readlinesync.questionInt("");

                console.log("\nDigite o valor a ser depositado: ")
                valor = readlinesync.questionFloat("");

                contas.depositar(numero, valor);
                keyPress()
                break;
            case 8:
                console.log(colors.fg.whitestrong,"\n\nTransferencia entre Contas\n\n", colors.reset,);

                console.log("Digite o numero da conta de origem: ")
                numero = readlinesync.questionInt("");

                console.log("\nDigite o numero da conta de destino: ")
                numeroDestino = readlinesync.questionInt("");

                console.log("\nDigite o valor a ser transferido: ")
                valor = readlinesync.questionFloat("");

                contas.transferir(numero, numeroDestino, valor);
                keyPress()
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