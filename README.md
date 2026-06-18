# SGDOP - Front-end (Painel CSR/SPA)

Este projeto consiste no desenvolvimento da interface do usuário para o **SGDOP (Sistema de Gestão de Diárias em Órgãos Públicos)**. A aplicação foi construída utilizando **React** e **Vite**, servindo como resposta prática ao Exercício 2 da cadeira de Frameworks Web.

## 💻 Modelo de Renderização Adotado: CSR / SPA

Conforme detalhado no relatório teórico, o modelo escolhido para esta interface foi o **CSR/SPA (Client-Side Rendering / Single Page Application)**. 

### Justificativa Técnica:
* **Desacoplamento Perfeito:** A interface opera de forma 100% independente do backend desenvolvido em **NestJS**, comunicando-se estritamente através de payloads dinâmicos em formato JSON.
* **Experiência do Usuário (UX):** Toda a navegação, submissão de dados e renderização do histórico ocorrem em uma única página, sem a necessidade de *reloads* completos no navegador.
* **Economia de Infraestrutura:** O servidor fica focado apenas na execução das regras de negócio e cálculo das diárias, enquanto o esforço de renderização visual é transferido para o navegador do cliente.

---

## 🛠️ Tecnologias Utilizadas

* **React 18** (Biblioteca para construção de interfaces reativas)
* **Vite 5** (Ferramenta de build rápida para SPAs)
* **JavaScript (ES6+)**
* **CSS-in-JS** (Estilização encapsulada diretamente nos componentes)

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de possuir o **Node.js** (versão 20 ou superior) instalado em sua máquina.

### 1. Clonar ou Acessar o Diretório
Navegue até a pasta do projeto utilizando o terminal:
```bash
cd sgdop-frontend