document.getElementById("decisionForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const destino = document.getElementById("destino").value;
  const temporada = document.getElementById("temporada").value;
  const interesse = document.getElementById("interesse").value;
  const orcamento = document.getElementById("orcamento").value;

  let resposta = "";

  if (!usuario || !destino || !temporada || !interesse || !orcamento) {
    resposta = "Por favor, preencha todas as opções para gerar uma recomendação.";
  } 
  else if (usuario === "turista") {
    resposta += "👤 Perfil: Turista\n\n";

    if (destino === "aracaju") {
      resposta += "📍 Aracaju é ideal para quem busca conforto, boa gastronomia e infraestrutura turística.\n";
    } else if (destino === "sao_cristovao") {
      resposta += "📍 São Cristóvão oferece uma experiência histórica e cultural autêntica.\n";
    } else if (destino === "xingo") {
      resposta += "📍 Os Cânions do Xingó proporcionam contato intenso com a natureza e ecoturismo.\n";
    } else if (destino === "praia_saco") {
      resposta += "📍 A Praia do Saco é indicada para quem busca tranquilidade e belas paisagens naturais.\n";
    }

    if (temporada === "alta") {
      resposta += "📅 Alta temporada: espere maior movimento e preços elevados, mas com mais eventos e serviços disponíveis.\n";
    } else {
      resposta += "📅 Baixa temporada: menos fluxo turístico, preços mais acessíveis e experiência mais tranquila.\n";
    }

    if (orcamento === "baixo") {
      resposta += "💰 Orçamento baixo: priorize hospedagens econômicas, transporte público e atrações gratuitas.\n";
    } else if (orcamento === "medio") {
      resposta += "💰 Orçamento médio: permite boas pousadas, passeios guiados e experiências gastronômicas regionais.\n";
    } else {
      resposta += "💰 Orçamento alto: possibilita hotéis de alto padrão, passeios exclusivos e serviços personalizados.\n";
    }

    resposta += "\n✅ Recomendação final: planeje sua viagem considerando a sazonalidade e seu perfil de interesse para melhor aproveitamento turístico.";
  } 
  else if (usuario === "empreendedor") {
    resposta += "👤 Perfil: Empreendedor do Turismo\n\n";

    if (destino === "aracaju") {
      resposta += "📍 Aracaju apresenta forte demanda turística e oportunidades em gastronomia, hotelaria e serviços urbanos.\n";
    } else if (destino === "sao_cristovao") {
      resposta += "📍 São Cristóvão possui potencial para turismo cultural, eventos históricos e economia criativa.\n";
    } else if (destino === "xingo") {
      resposta += "📍 Os Cânions do Xingó são estratégicos para investimentos em ecoturismo, passeios náuticos e turismo sustentável.\n";
    } else if (destino === "praia_saco") {
      resposta += "📍 A Praia do Saco oferece oportunidades para empreendimentos voltados ao turismo de lazer e natureza.\n";
    }

    if (temporada === "alta") {
      resposta += "📅 Alta temporada: maior retorno financeiro, porém exige planejamento operacional e gestão de demanda.\n";
    } else {
      resposta += "📅 Baixa temporada: momento estratégico para inovação, promoções e fidelização de clientes.\n";
    }

    if (orcamento === "baixo") {
      resposta += "💰 Investimento baixo: foque em serviços locais, experiências simples e parcerias comunitárias.\n";
    } else if (orcamento === "medio") {
      resposta += "💰 Investimento médio: viável para pousadas, agências locais e serviços especializados.\n";
    } else {
      resposta += "💰 Investimento alto: indicado para resorts, experiências premium e projetos estruturados.\n";
    }

    resposta += "\n✅ Recomendação final: analise o perfil da demanda turística e invista de forma sustentável e estratégica.";
  }

  document.getElementById("resposta").innerText = resposta;
  document.getElementById("resultado").style.display = "block";
});
