# CodeFusion AI

## Problem statement

Practising coding problems means switching between a problem site, an editor and a separate AI chat. When you get stuck, you have to copy the question and your code into a chatbot by hand and explain the context every time.

## Solution

The frontend of a LeetCode-style coding practice platform with an AI assistant built in. The problem, the editor and the chat live in one place, and the assistant already has the question and your code when you ask for help.

## Tech stack

Vue 3 (Composition API), Vite, Pinia, Vue Router, Tailwind CSS, Axios, Monaco Editor, CodeMirror, Marked, Lucide icons. Talks to a FastAPI backend ([Codefusion-AI-backend](https://github.com/SHRI171981/Codefusion-AI-backend)).

## Features

- **Problem list and problem page** with a split-pane layout: statement, constraints and examples on one side, a Monaco code editor and test cases on the other
- **AI chat assistant** with saved sessions per user that can be reopened later, and Markdown-rendered replies
- **Solve with AI**, which opens a conversation that already contains the question, and sends your current code along with it
- **Profile page** with problems solved and an easy, medium and hard breakdown
- **Home feed** with a news section
- **Dark mode** that remembers your choice
- **Authentication** with signup, login and a bearer token attached to every request automatically

## Future steps

- Run submitted code against the test cases
- Discussion forum and timed contests
- Streaming AI responses

## Getting started

```bash
npm install
npm run dev
```

Set the backend address in `src/api/axios.js` (`baseURL`). To work without a backend, point it at `http://localhost:3001` and run `npm run server`, which serves the sample problems in `db.json` with `json-server`.
