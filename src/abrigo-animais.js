class AbrigoAnimais {
   
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animaisConhecidos = {
      Rex: { especie: "cão", favoritos: ["RATO", "BOLA"] },
      Mimi: { especie: "gato", favoritos: ["BOLA", "LASER"] },
      Fofo: { especie: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
      Zero: { especie: "gato", favoritos: ["RATO", "BOLA"] },
      Bola: { especie: "cão", favoritos: ["CAIXA", "NOVELO"] },
      Bebe: { especie: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
      Loco: { especie: "jabuti", favoritos: ["SKATE", "RATO"] }
    };

    const animais = ordemAnimais.split(",");
    const brinquedos1 = brinquedosPessoa1.split(",");
    const brinquedos2 = brinquedosPessoa2.split(",");

    // Validar animais inválidos ou duplicados
    if (animais.some(a => !animaisConhecidos[a]) || animais.length !== new Set(animais).size) {
      return { lista: null, erro: "Animal inválido" };
    }

    // Função para verificar favoritos na ordem
    const contemNaOrdem = (listaPessoa, favoritos) => {
      let i = 0;
      for (let b of listaPessoa) {
        if (b === favoritos[i]) i++;
        if (i === favoritos.length) return true;
      }
      return false;
    };

    const resultadoTemp = []; // manter objeto {animal, dono}
    const contagemPessoa = { "pessoa 1": 0, "pessoa 2": 0 };

    for (let animal of animais) {
      const { especie, favoritos } = animaisConhecidos[animal];

      let pessoa1Ok = especie === "jabuti" && animal === "Loco"
        ? brinquedos1.some(b => favoritos.includes(b)) // Loco ignora ordem
        : contemNaOrdem(brinquedos1, favoritos);

      let pessoa2Ok = especie === "jabuti" && animal === "Loco"
        ? brinquedos2.some(b => favoritos.includes(b))
        : contemNaOrdem(brinquedos2, favoritos);

      let dono = "abrigo";

      // Verificar restrição de gatos
      if (especie === "gato" && pessoa1Ok && pessoa2Ok) {
        dono = "abrigo"; // gatos não dividem
      } else if (pessoa1Ok && !pessoa2Ok && contagemPessoa["pessoa 1"] < 3) {
        dono = "pessoa 1";
        contagemPessoa["pessoa 1"]++;
      } else if (!pessoa1Ok && pessoa2Ok && contagemPessoa["pessoa 2"] < 3) {
        dono = "pessoa 2";
        contagemPessoa["pessoa 2"]++;
      }

      resultadoTemp.push({ animal, dono });
    }

    // Ordenar alfabeticamente pelo nome do animal
    resultadoTemp.sort((a, b) => a.animal.localeCompare(b.animal));

    // Transformar no formato esperado
    const lista = resultadoTemp.map(item => `${item.animal} - ${item.dono}`);

    return { lista, erro: null };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
