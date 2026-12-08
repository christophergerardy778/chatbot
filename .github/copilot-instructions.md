# Project context

This project is an IA chat example using OLLAMA

**Purpose:** Learn how to integrate AI in my projects and how to use it locally

## Stack

- Node.js
- TypeScript
- PostgreSQL

## Naming conventions

- Files are **Kebab-case**
- API request and response contract files use the `.input.ts` and `.output.ts` suffixes, respectively. These suffixes are reserved for API boundary types, for example `create-chat.input.ts` and `create-chat.output.ts`.
- Use-case files use `.command.ts` for write operations (`add`, `create`, `update`, `delete`) and `.query.ts` for read operations (`get`, `list`), for example `create-chat.command.ts` and `get-chats.query.ts`.
- A use case has one responsibility and one public entry point named `execute`.
- A use case's `execute` method accepts exactly one parameter: an object whose type encapsulates all parameters. Define that type alongside the use case using the matching `.command.ts` or `.query.ts` file, for example `CreateChatCommand` or `GetChatsQuery`.
