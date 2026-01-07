# 🚀 First Fastify API

Projeto desenvolvido durante um **mini curso de Fastify**, aprendendo a criar APIs RESTful com TypeScript e Node.js.

## 📚 Sobre o Curso

Este projeto faz parte do **Curso Completo de TypeScript em Node.js** do canal [Rincko Dev](https://www.youtube.com/@rinckodev), especificamente a aula sobre criação de APIs com Fastify.

**Vídeo do curso:** [38 - Criando um projeto de API com fastify](https://www.youtube.com/watch?v=KGMcmEgTcpo)

## 🛠️ Tecnologias Utilizadas

- **Fastify** - Framework web rápido e eficiente para Node.js
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Node.js** - Runtime JavaScript
- **Zod** - Validação de schemas
- **Better SQLite3** - Banco de dados SQLite
- **Consola** - Logger elegante para Node.js
- **Chalk** - Estilização de terminal

## 📦 Instalação

```bash
# Instalar dependências
npm install
```

## 🚀 Executando o Projeto

```bash
# Modo desenvolvimento (com hot reload)
npm run dev

# Build do projeto
npm run build

# Executar em produção
npm start
```

## 📁 Estrutura do Projeto

```
src/
├── database/       # Configuração do banco de dados
├── functions/      # Funções utilitárias
├── routes/         # Rotas da API
├── settings/       # Configurações e variáveis de ambiente
└── index.ts        # Arquivo principal
```

## 🔧 Configuração

Crie um arquivo `.env` na raiz do projeto com as variáveis de ambiente necessárias:

```env
PORT=3000
NODE_ENV=development
```

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia o servidor em modo desenvolvimento
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executa o projeto em produção

## 🎯 Objetivos do Curso

- Aprender a criar APIs RESTful com Fastify
- Implementar validação de dados com Zod
- Configurar banco de dados SQLite
- Organizar código com TypeScript
- Entender arquitetura de projetos Node.js

## 📖 Recursos

- [Documentação do Fastify](https://www.fastify.io/)
- [Documentação do TypeScript](https://www.typescriptlang.org/)
- [Canal Rincko Dev](https://www.youtube.com/@rinckodev)

---

Desenvolvido durante o mini curso de Fastify 🎓
