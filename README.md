# Proffy — Web (front-end)

![Proffy](readme_imgs/proffy.PNG)

Site do **Proffy**, uma plataforma para conectar alunos a professores: quem
quer estudar encontra um professor pela matéria, dia e horário; quem quer dar
aulas se cadastra com sua matéria, preço e horários disponíveis.

> Projeto desenvolvido durante a **Next Level Week #2** da Rocketseat, para praticar desenvolvimento full stack.

O Proffy é dividido em três repositórios que funcionam juntos:

| Repositório                                                                     | O que é                          |
| ------------------------------------------------------------------------------- | -------------------------------- |
| [proffy-api-backend](https://github.com/lucasrennok/proffy-api-backend)         | API em Node.js + SQLite          |
| **proffy-web-frontend** (este)                                                  | Site (React)                     |
| [proffy-mobile-frontend](https://github.com/lucasrennok/proffy-mobile-frontend) | App mobile (React Native + Expo) |

## Funcionalidades

### Estudar

Na tela inicial, clique em **Estudar**:

![Estudar](readme_imgs/study.PNG)

Escolha a matéria, o dia da semana e o horário e clique em **Buscar**. Os
professores disponíveis aparecem com preço por hora e um botão para entrar em
contato pelo WhatsApp.

![Filtros](readme_imgs/filters.PNG)

### Dar aulas

Na tela inicial, clique em **Dar aulas**:

![Dar aulas](readme_imgs/give_classes.PNG)

Preencha seus dados (nome, foto, WhatsApp e biografia), a matéria, o custo da
hora/aula e os horários disponíveis.

## Tecnologias

- React + TypeScript
- Vite
- React Router
- Axios

## Como rodar

Requisitos: **Node.js 26** (LTS) e a
[API](https://github.com/lucasrennok/proffy-api-backend) rodando.

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3333
npm start              # http://localhost:3000
```

### Scripts

| Script              | O que faz                         |
| ------------------- | --------------------------------- |
| `npm start`         | Servidor de desenvolvimento       |
| `npm run build`     | Build de produção na pasta `build` |
| `npm run preview`   | Serve a build localmente          |
| `npm run typecheck` | Verifica os tipos (TypeScript)    |

### Variáveis de ambiente (`.env`)

| Variável       | Descrição   | Padrão                  |
| -------------- | ----------- | ----------------------- |
| `VITE_API_URL` | URL da API  | `http://localhost:3333` |

## Licença

[MIT](LICENSE)
