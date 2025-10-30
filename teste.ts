// arquivo: index.ts

// Função que soma dois números
function somar(a: number, b: number): number {
    return a + b;
  }
  
  // Função que imprime uma saudação
  function saudacao(nome: string): void {
    console.log(`Olá, ${nome}! Bem-vindo ao TypeScript 🚀`);
  }
  
  // Usando as funções
  const resultado = somar(10, 5);
  console.log(`Resultado da soma: ${resultado}`);
  
  saudacao("Luiz");
  