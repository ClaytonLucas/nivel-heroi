const heroi = {"nome": "Superman", "experiencia": 2000}

function exibirHeroi(heroi) {
  let xp = "";
//   console.log(heroi.experiencia);
  if(heroi.experiencia < 1000) {
    xp = "Ferro";
  } else if(heroi.experiencia < 2000) {
    xp = "Bronze";
  } else if(heroi.experiencia < 5000) {
    xp = "Prata";
  } else if(heroi.experiencia < 7000) {
    xp = "Ouro";
  } else if(heroi.experiencia < 8000) {
    xp = "Platina";
  } else if(heroi.experiencia < 9000) {
    xp = "Ascendente";
  } else if(heroi.experiencia < 10000) {
    xp = "Imortal";
  } else if(heroi.experiencia > 10000) {
    xp = "Radiante";
  }

  return xp;
}

console.log(`O Herói de nome ${heroi.nome} está no nível: ${exibirHeroi(heroi)}`);

// Chamada da função
exibirHeroi(heroi);