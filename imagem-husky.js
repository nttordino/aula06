// Função assíncrona para buscar imagem de Husky
async function buscarHusky() {
  try {
    // Requisição para a API
    const resposta = await fetch("https://dog.ceo/api/breed/husky/images/random");

    // Converter resposta para JSON
    const dados = await resposta.json();

    // Exibir a URL da imagem
    console.log(`🐺 Husky: ${dados.message}`);
  } catch (erro) {
    console.error("Erro ao buscar imagem do Husky:", erro);
  }
}

// Executar a função
buscarHusky();