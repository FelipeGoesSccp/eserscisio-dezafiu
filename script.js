function descobrirCavaleiro() {
    const inputData = document.getElementById('dataNascimento').value;
    
    if (!inputData) {
        alert('Eleve seu cosmo e preencha uma data válida!');
        return;
    }

    const data = new Date(inputData + 'T00:00:00'); 
    const dia = data.getDate();
    const mes = data.getMonth() + 1; 

    let cavaleiro = "";
    let poder = "";
    let imagem = ""; // <-- Nova variável para guardar o link da imagem

    if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) {
        cavaleiro = "Mu de Áries";
        poder = "Mestre da telecinese e criador da invulnerável Muralha de Cristal.";
        imagem = "https://i.pinimg.com/736x/7f/a1/0c/7fa10cbf5d782032841654d5caf19029.jpg";
    } else if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) {
        cavaleiro = "Aldebaran de Touro";
        poder = "Força física inigualável. Seu golpe letal é o Grande Chifre.";
        imagem = "https://i.pinimg.com/736x/2f/0c/17/2f0c1752df37c8e9789d605776f0c36c.jpg";
    } else if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) {
        cavaleiro = "Saga de Gêmeos";
        poder = "Controla mentes e destrói galáxias inteiras com a Explosão Galáctica.";
        imagem = "https://i.pinimg.com/736x/a5/a2/e0/a5a2e09eb82cdfc1b57b1d82267e3e84.jpg";
    } else if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) {
        cavaleiro = "Máscara da Morte de Câncer";
        poder = "Capaz de enviar a alma de seus oponentes direto para as Ondas do Inferno.";
        imagem = "https://i.pinimg.com/736x/88/08/0b/88080b549a363d79862795e8067b9b6e.jpg";
    } else if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) {
        cavaleiro = "Aiolia de Leão";
        poder = "Dispara milhões de golpes na velocidade da luz com o Relâmpago de Plasma.";
        imagem = "https://i.pinimg.com/1200x/e6/71/9b/e6719b8c6af68dc20950c683c370730f.jpg";
    } else if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) {
        cavaleiro = "Shaka de Virgem";
        poder = "O homem mais próximo de Deus. Retira os sentidos dos inimigos com o Tesouro do Céu.";
        imagem = "https://i.pinimg.com/736x/3b/2a/3c/3b2a3cff9b4713126e4cdd57a36dc25f.jpg";
    } else if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) {
        cavaleiro = "Dohko de Libra";
        poder = "Mestre do Cólera dos Cem Dragões e o justo guardião das 12 Armas de Libra.";
        imagem = "https://i.pinimg.com/736x/5b/ed/df/5beddfb13426b9eca09b1a137a29826b.jpg";
    } else if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) {
        cavaleiro = "Milo de Escorpião";
        poder = "Paralisa e destrói o sistema nervoso central com os 15 golpes da Agulha Escarlate.";
        imagem = "https://i.pinimg.com/736x/ce/83/62/ce8362abbcb8735fa6a918c93124eb8d.jpg";
    } else if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) {
        cavaleiro = "Aiolos de Sagitário";
        poder = "O leal herói que empunha o arco dourado e a Flecha da Justiça.";
        imagem = "https://i.pinimg.com/1200x/b3/a6/5c/b3a65c63e758c2c200ba2f4725d9899f.jpg";
    } else if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) {
        cavaleiro = "Shura de Capricórnio";
        poder = "Seus braços e pernas são tão afiados quanto a própria espada sagrada Excalibur.";
        imagem = "https://i.pinimg.com/736x/d2/ca/cc/d2caccd7de481a36fccdd1b0b696c254.jpg";
    } else if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) {
        cavaleiro = "Camus de Aquário";
        poder = "O mago do gelo. Congela qualquer coisa com a Execução Aurora no zero absoluto.";
        imagem = "https://i.pinimg.com/1200x/af/27/40/af2740f59ac2f023107236a77f852571.jpg";
    } else if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) {
        cavaleiro = "Afrodite de Peixes";
        poder = "Luta usando as belas, porém mortais, Rosas Diabólicas Reais.";
        imagem = "https://i.pinimg.com/736x/f3/8b/52/f38b5279a827dc3b6b318ec7da06f583.jpg";
    }

    const divResultado = document.getElementById('resultado');
    
    // Injeta o HTML dinamicamente agora com a tag <img> incluída
    divResultado.innerHTML = `
        <h2>✨ ${cavaleiro} ✨</h2>
        <img src="${imagem}" alt="Imagem do cavaleiro ${cavaleiro}" class="img-cavaleiro">
        <p><strong>Poder:</strong> ${poder}</p>
    `;
    divResultado.classList.remove('escondido');
    divResultado.style.display = 'block';
}