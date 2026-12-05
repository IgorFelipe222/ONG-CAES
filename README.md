# Focinho Feliz - ONG de Cães (v2-javascript)

Site institucional da ONG fictícia **Focinho Feliz**, localizada em Sousa - PB, evoluído de uma página estática (HTML5 + CSS3) para uma aplicação web dinâmica e interativa com JavaScript puro e consumo de APIs externas.

## Funcionalidades Implementadas

### 1. Calculadora de Impacto e Cotação em Tempo Real (AwesomeAPI)

* Na seção **Como Doar**, o visitante pode digitar um valor em Real (`R$`) ou escolher atalhos rápidos (`R$ 25`, `R$ 50`, `R$ 100`, `R$ 200`).
* O JavaScript calcula automaticamente quantos cães são alimentados e quantas doses de vacina a doação ajuda a custear, atualizando o HTML em tempo real.
* Consome a **AwesomeAPI** (`https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL`) via `fetch` e `async/await` para converter o valor doado para **Dólar (USD)** e **Euro (EUR)** usando a cotação atual, com tratamento de erro caso a API esteja indisponível.

### 2. Formulário "Seja um Voluntário" com Validação + ViaCEP

* Validação em tempo real (eventos `input` e `submit`) para nome, e-mail, telefone e senha (mínimo de 6 caracteres), alterando classes CSS (`.campo-valido` e `.campo-invalido`) e mensagens de erro dinamicamente.
* Integração com a API **ViaCEP** (`https://viacep.com.br/ws/{cep}/json/`): ao digitar os 8 dígitos do CEP, os campos de rua, bairro, cidade e UF são preenchidos automaticamente.

### 3. Mapa Interativo da ONG (Leaflet.js)

* Na seção **Onde Atuamos**, foi integrado um mapa interativo com **Leaflet.js** e OpenStreetMap centralizado em Sousa - PB.
* Exibe marcadores com popups informativos para a **Sede da ONG**, **Feira de Adoção** e **Clínica Parceira**, além de um círculo indicando a área principal de resgates.
* Botões interativos permitem focar e abrir o popup de cada ponto diretamente no mapa.

### 4. Interatividade de Interface (Eventos e DOM)

* **Menu Mobile:** botão hambúrguer que abre e fecha a navegação em telas menores.
* **Copiar Chave PIX:** botão na seção de doação que copia a chave para a área de transferência e altera texto e cor dinamicamente.
* **Botão Voltar ao Topo:** aparece automaticamente durante a rolagem da página (`scroll`) e retorna suavemente ao início ao ser clicado.

## Estrutura de Arquivos

* `index.html` — Estrutura semântica HTML5 sem scripts inline.
* `style.css` — Estilização responsiva (*Mobile-First* com Flexbox e CSS Grid).
* `script.js` — Código JavaScript separado responsável pelos eventos, manipulação do DOM e chamadas às APIs.
* Imagens do projeto (`logo.svg`, `banner.jpg`, `resgate.jpg`, `castracao.jpg`, `vacinacao.jpg`, `feira-adocao.jpg`, `passeios.jpg`, `lar-temporario.jpg`) na raiz do repositório.

> **Observação:** Os caminhos das imagens no `index.html` foram ajustados para apontar diretamente para a raiz do repositório, garantindo que todas carreguem corretamente.

## Tecnologias Utilizadas

* HTML5 e CSS3
* JavaScript (ES6+ / Vanilla JS)
* [AwesomeAPI - Cotações](https://docs.awesomeapi.com.br/api-de-moedas)
* [ViaCEP](https://viacep.com.br/)
* [Leaflet.js](https://leafletjs.com/)