# 📱 ConectaSénior

> **Plataforma para ensinar idosos a utilizar serviços digitais**

## 📋 Ficha de Identificação do Grupo

| Campo | Descrição |
|-------|-----------|
| **Tema do Projeto** | Plataforma para ensinar idosos a utilizar serviços digitais |
| **Nome do Grupo** | ConectaSénior |

## 👥 Elementos do Grupo e Funções

| Nome | Função | Responsabilidades |
|------|--------|-------------------|
| **David** | Coordenador e Responsável pela Comunicação | Gestão dos prazos, organização das tarefas do grupo e contacto com a professora e eventuais utilizadores de teste |
| **Afonso L.** | Investigador | Levantamento dos serviços digitais essenciais (como o SNS 24, Portal das Finanças ou videochamadas) e identificação das principais dificuldades sentidas pelos idosos |
| **Rafael** | Designer / Apresentação | Desenvolvimento do aspecto visual da plataforma, criação dos guias ilustrados e preparação da apresentação final |

## 🗓️ Cronograma das Ações

### Fase 1 — Investigação
- Identificação dos serviços digitais mais utilizados por idosos
- Entrevistas e inquéritos para perceber dificuldades
- Análise de plataformas existentes
- Definição de requisitos da plataforma
- **Responsável:** Afonso L.

### Fase 2 — Design
- Desenvolvimento da identidade visual da plataforma
- Criação de wireframes e protótipos
- Design dos guias ilustrados passo-a-passo
- Testes de usabilidade com utilizadores-alvo
- **Responsável:** Rafael

### Fase 3 — Desenvolvimento
- Implementação da plataforma web
- Integração dos tutoriais e guias interativos
- Adaptação para acessibilidade (letras grandes, contraste)
- Testes funcionais
- **Responsável:** Equipa Completa

### Fase 4 — Testes
- Sessões de teste com idosos voluntários
- Recolha de feedback e sugestões de melhoria
- Ajustes finais na plataforma
- Documentação dos resultados
- **Responsável:** David (coordenação)

### Fase 5 — Apresentação
- Preparação da apresentação final
- Elaboração do relatório do projeto
- Apresentação à professora e turma
- Reflexão sobre o processo e aprendizagens
- **Responsável:** Rafael (design) + Equipa

## 🚀 Serviços Digitais a Abordar

- 🏥 **SNS 24** — Acesso à linha de saúde, marcação de consultas
- 💰 **Portal das Finanças** — Consulta de IRS, pagamento de impostos
- 📹 **Videochamadas** — Zoom, Skype, WhatsApp Video
- 🏦 **Homebanking** — Consultar saldo, transferências, pagamentos
- 📧 **Email** — Criar e utilizar conta de email
- 🛒 **Compras Online** — Encomendas de supermercado e outros produtos

## 🛠️ Tecnologias

- **React 18** — Framework para a interface
- **TypeScript** — Tipagem estática
- **Vite** — Build tool e dev server
- **CSS3** — Estilos customizados (variáveis CSS, Grid, Flexbox)
- **Google Fonts** — Tipografia Inter

## 📦 Como executar localmente

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🚀 Deploy no Vercel

Este projeto está pronto para deploy no **Vercel**.

### Opção 1: Via GitHub (Recomendado)
1. Fazer push deste repositório para o GitHub
2. Aceder a [vercel.com](https://vercel.com)
3. Clicar em "New Project"
4. Importar o repositório do GitHub
5. O Vercel deteta automaticamente o Vite e configura o build
6. Clicar em "Deploy"

### Opção 2: Via CLI
```bash
# Instalar a CLI do Vercel
npm install -g vercel

# Fazer deploy
vercel

# Para produção
vercel --prod
```

---

© 2025 ConectaSénior — Projeto Académico
