// =========================================================
// 1. MENU MOBILE E BOTÃO VOLTAR AO TOPO (EVENTOS DE CLIQUE E ROLAGEM)
// =========================================================
const btnMenu = document.querySelector('#btn-menu');
const menuPrincipal = document.querySelector('#menu-principal');
const linksMenu = document.querySelectorAll('#menu-principal a');
const btnTopo = document.querySelector('#btn-topo');

btnMenu.addEventListener('click', () => {
    const aberto = menuPrincipal.classList.toggle('ativo');
    btnMenu.setAttribute('aria-expanded', aberto);
});

// Fecha o menu mobile ao clicar em qualquer link
linksMenu.forEach((link) => {
    link.addEventListener('click', () => {
        menuPrincipal.classList.remove('ativo');
        btnMenu.setAttribute('aria-expanded', 'false');
    });
});

// Mostra ou esconde o botão "Voltar ao Topo" conforme a rolagem da tela
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTopo.classList.add('visivel');
    } else {
        btnTopo.classList.remove('visivel');
    }
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =========================================================
// 2. BOTÃO COPIAR CHAVE PIX (ALTERAÇÃO DINÂMICA DE HTML E CSS)
// =========================================================
const btnCopiarPix = document.querySelector('#btn-copiar-pix');
const chavePix = document.querySelector('#chave-pix');

btnCopiarPix.addEventListener('click', async () => {
    const texto = chavePix.textContent.trim();

    try {
        await navigator.clipboard.writeText(texto);
    } catch {
        // Fallback caso o navegador bloqueie a área de transferência
        const temp = document.createElement('input');
        temp.value = texto;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
    }

    btnCopiarPix.textContent = 'Chave copiada!';
    btnCopiarPix.classList.add('btn-copiado');

    setTimeout(() => {
        btnCopiarPix.textContent = 'Copiar chave PIX';
        btnCopiarPix.classList.remove('btn-copiado');
    }, 2500);
});


// =========================================================
// 3. CALCULADORA DE IMPACTO E COTAÇÃO DE MOEDAS (AWESOMEAPI)
// =========================================================
const inputValorDoacao = document.querySelector('#valor-doacao');
const botoesValor = document.querySelectorAll('.btn-valor');
const textoImpacto = document.querySelector('#texto-impacto');
const textoDetalheImpacto = document.querySelector('#texto-detalhe-impacto');
const valorUsdEl = document.querySelector('#valor-usd');
const valorEurEl = document.querySelector('#valor-eur');
const cotacaoUsdEl = document.querySelector('#cotacao-usd');
const cotacaoEurEl = document.querySelector('#cotacao-eur');
const statusCotacaoEl = document.querySelector('#status-cotacao');

// Valores de referência caso a API esteja indisponível
let cotacoes = {
    USD: 5.50,
    EUR: 6.00
};

async function buscarCotacoes() {
    const url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL';

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error('Erro ao consultar cotações');
        }

        const dados = await resposta.json();
        cotacoes.USD = Number(dados.USDBRL.bid);
        cotacoes.EUR = Number(dados.EURBRL.bid);

        cotacaoUsdEl.textContent = `1 USD = R$ ${cotacoes.USD.toFixed(2).replace('.', ',')}`;
        cotacaoEurEl.textContent = `1 EUR = R$ ${cotacoes.EUR.toFixed(2).replace('.', ',')}`;
        statusCotacaoEl.textContent = `Cotação em tempo real via AwesomeAPI (${dados.USDBRL.create_date}).`;
    } catch (erro) {
        cotacaoUsdEl.textContent = `Estimado: R$ ${cotacoes.USD.toFixed(2).replace('.', ',')}`;
        cotacaoEurEl.textContent = `Estimado: R$ ${cotacoes.EUR.toFixed(2).replace('.', ',')}`;
        statusCotacaoEl.textContent = 'Não foi possível atualizar a cotação online. Exibindo valores estimados.';
    }

    atualizarCalculadora();
}

function atualizarCalculadora() {
    const valorBRL = Number(inputValorDoacao.value);

    if (!valorBRL || valorBRL <= 0) {
        textoImpacto.textContent = 'Informe um valor positivo';
        textoDetalheImpacto.textContent = 'Qualquer quantia ajuda nossos cães.';
        valorUsdEl.textContent = 'US$ 0,00';
        valorEurEl.textContent = '€ 0,00';
        return;
    }

    // Cálculo de impacto: cada R$ 10 alimenta 1 cão por 1 dia (aprox. 1 kg de ração)
    const caesAlimentados = Math.max(1, Math.floor(valorBRL / 10));
    const vacinas = Math.floor(valorBRL / 50);

    textoImpacto.textContent = `Alimenta ${caesAlimentados} ${caesAlimentados === 1 ? 'cão' : 'cães'} por 1 dia`;

    if (vacinas >= 1) {
        textoDetalheImpacto.textContent = `Ou garante ${vacinas} ${vacinas === 1 ? 'dose' : 'doses'} de vacina.`;
    } else {
        textoDetalheImpacto.textContent = `Ajuda na compra de ração e medicamentos básicos.`;
    }

    const convertidoUSD = valorBRL / cotacoes.USD;
    const convertidoEUR = valorBRL / cotacoes.EUR;

    valorUsdEl.textContent = `US$ ${convertidoUSD.toFixed(2).replace('.', ',')}`;
    valorEurEl.textContent = `€ ${convertidoEUR.toFixed(2).replace('.', ',')}`;
}

inputValorDoacao.addEventListener('input', () => {
    botoesValor.forEach((btn) => btn.classList.remove('ativo'));
    atualizarCalculadora();
});

botoesValor.forEach((botao) => {
    botao.addEventListener('click', () => {
        botoesValor.forEach((btn) => btn.classList.remove('ativo'));
        botao.classList.add('ativo');
        inputValorDoacao.value = botao.dataset.valor;
        atualizarCalculadora();
    });
});

// Carrega as cotações ao iniciar a página
buscarCotacoes();


// =========================================================
// 4. FORMULÁRIO "SEJA UM VOLUNTÁRIO" (VALIDAÇÃO + VIACEP)
// =========================================================
const formVoluntario = document.querySelector('#form-voluntario');
const campoNome = document.querySelector('#nome');
const campoEmail = document.querySelector('#email');
const campoTelefone = document.querySelector('#telefone');
const campoSenha = document.querySelector('#senha');
const campoCep = document.querySelector('#cep');
const campoRua = document.querySelector('#rua');
const campoBairro = document.querySelector('#bairro');
const campoCidade = document.querySelector('#cidade');
const campoUf = document.querySelector('#uf');
const campoArea = document.querySelector('#area-interesse');

const erroNome = document.querySelector('#erro-nome');
const erroEmail = document.querySelector('#erro-email');
const erroTelefone = document.querySelector('#erro-telefone');
const erroSenha = document.querySelector('#erro-senha');
const erroCep = document.querySelector('#erro-cep');
const feedbackVoluntario = document.querySelector('#feedback-voluntario');

function definirEstadoCampo(input, spanErro, valido, mensagem) {
    if (valido) {
        input.classList.remove('campo-invalido');
        input.classList.add('campo-valido');
        spanErro.textContent = '';
    } else {
        input.classList.remove('campo-valido');
        input.classList.add('campo-invalido');
        spanErro.textContent = mensagem;
    }
    return valido;
}

function validarNome() {
    const valor = campoNome.value.trim();
    return definirEstadoCampo(
        campoNome,
        erroNome,
        valor.length >= 3,
        'Digite pelo menos 3 caracteres.'
    );
}

function validarEmail() {
    const valor = campoEmail.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return definirEstadoCampo(
        campoEmail,
        erroEmail,
        regexEmail.test(valor),
        'Informe um e-mail válido.'
    );
}

function validarTelefone() {
    const numeros = campoTelefone.value.replace(/\D/g, '');
    return definirEstadoCampo(
        campoTelefone,
        erroTelefone,
        numeros.length >= 10,
        'Digite um telefone com DDD (mín. 10 dígitos).'
    );
}

function validarSenha() {
    const valor = campoSenha.value;
    return definirEstadoCampo(
        campoSenha,
        erroSenha,
        valor.length >= 6,
        'A senha deve ter pelo menos 6 caracteres.'
    );
}

// Busca endereço automaticamente na API ViaCEP
async function buscarCep(cepLimpo) {
    erroCep.textContent = 'Buscando endereço...';

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
            definirEstadoCampo(campoCep, erroCep, false, 'CEP não encontrado.');
            campoRua.value = '';
            campoBairro.value = '';
            campoCidade.value = '';
            campoUf.value = '';
            return false;
        }

        campoRua.value = dados.logradouro || '';
        campoBairro.value = dados.bairro || '';
        campoCidade.value = dados.localidade || '';
        campoUf.value = dados.uf || '';
        return definirEstadoCampo(campoCep, erroCep, true, '');
    } catch {
        return definirEstadoCampo(
            campoCep,
            erroCep,
            false,
            'Erro ao consultar o ViaCEP. Tente novamente.'
        );
    }
}

// Validação em tempo real conforme o usuário digita
campoNome.addEventListener('input', validarNome);
campoEmail.addEventListener('input', validarEmail);
campoTelefone.addEventListener('input', validarTelefone);
campoSenha.addEventListener('input', validarSenha);

campoCep.addEventListener('input', () => {
    let apenasNumeros = campoCep.value.replace(/\D/g, '').slice(0, 8);

    // Formata visualmente como 00000-000
    if (apenasNumeros.length > 5) {
        campoCep.value = `${apenasNumeros.slice(0, 5)}-${apenasNumeros.slice(5)}`;
    } else {
        campoCep.value = apenasNumeros;
    }

    if (apenasNumeros.length === 8) {
        buscarCep(apenasNumeros);
    } else {
        campoCep.classList.remove('campo-valido', 'campo-invalido');
        erroCep.textContent = '';
    }
});

formVoluntario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const nomeOk = validarNome();
    const emailOk = validarEmail();
    const telefoneOk = validarTelefone();
    const senhaOk = validarSenha();

    const cepNumeros = campoCep.value.replace(/\D/g, '');
    let cepOk = false;

    if (cepNumeros.length === 8) {
        cepOk = await buscarCep(cepNumeros);
    } else {
        definirEstadoCampo(campoCep, erroCep, false, 'Digite um CEP com 8 números.');
    }

    feedbackVoluntario.hidden = false;

    if (!nomeOk || !emailOk || !telefoneOk || !senhaOk || !cepOk) {
        feedbackVoluntario.classList.add('erro');
        feedbackVoluntario.textContent = 'Por favor, corrija os campos destacados antes de enviar.';
        return;
    }

    feedbackVoluntario.classList.remove('erro');
    feedbackVoluntario.innerHTML = `
        <strong>Cadastro recebido com sucesso, ${campoNome.value.trim()}!</strong><br>
        Área escolhida: <em>${campoArea.value}</em>.<br>
        Cidade: ${campoCidade.value || 'Não informada'} - ${campoUf.value || ''}.
        Entraremos em contato pelo e-mail <strong>${campoEmail.value.trim()}</strong>.
    `;

    formVoluntario.reset();
    document.querySelectorAll('.campo-valido').forEach((el) => el.classList.remove('campo-valido'));
});


// =========================================================
// 5. MAPA INTERATIVO DA ONG COM LEAFLET.JS
// =========================================================
const botoesPonto = document.querySelectorAll('.btn-ponto');

// Pontos de atuação da ONG em Sousa - PB
const pontosOng = {
    sede: {
        coords: [-6.7611, -38.2286],
        titulo: 'Sede Focinho Feliz',
        descricao: 'Av. dos Latidos, 120 - Centro, Sousa - PB.<br>Recebimento de ração e visitas.'
    },
    feira: {
        coords: [-6.7595, -38.2312],
        titulo: 'Feira Mensal de Adoção',
        descricao: 'Praça da Matriz - Sousa - PB.<br>Todo 1º sábado do mês, das 08h às 12h.'
    },
    clinica: {
        coords: [-6.7642, -38.2245],
        titulo: 'Clínica Veterinária Parceira',
        descricao: 'Atendimento de castração e vacinação dos cães resgatados.'
    }
};

if (typeof L !== 'undefined') {
    const mapa = L.map('mapa-ong').setView(pontosOng.sede.coords, 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapa);

    // Círculo indicando o raio principal de resgate na cidade
    L.circle(pontosOng.sede.coords, {
        color: '#FF6F61',
        fillColor: '#FF6F61',
        fillOpacity: 0.15,
        radius: 900
    }).addTo(mapa);

    const marcadores = {};

    Object.keys(pontosOng).forEach((chave) => {
        const ponto = pontosOng[chave];
        const marcador = L.marker(ponto.coords).addTo(mapa);
        marcador.bindPopup(`<strong>${ponto.titulo}</strong><br>${ponto.descricao}`);
        marcadores[chave] = marcador;
    });

    // Abre o popup da sede por padrão
    marcadores.sede.openPopup();

    // Centraliza o mapa quando o usuário clica nos botões acima do mapa
    botoesPonto.forEach((botao) => {
        botao.addEventListener('click', () => {
            botoesPonto.forEach((btn) => btn.classList.remove('ativo'));
            botao.classList.add('ativo');

            const chave = botao.dataset.ponto;
            const ponto = pontosOng[chave];

            mapa.setView(ponto.coords, 16);
            marcadores[chave].openPopup();
        });
    });
}
