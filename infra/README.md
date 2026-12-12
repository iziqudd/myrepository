# 2 ЧАСТЬ

## Инструкция к запуску

перед работой необходимо выполнить "fnm use"
**Тестовые данные для входа:** логин `admin`, пароль `q123123123`

## Требования

- Node.js 24
- Yarn 4.18.1

## ? Почему Yarn ?

Выбран Yarn 4: он быстрее npm при повторных установках, гарантирует воспроизводимость через 
yarn.lock, а версия закреплена в packageManager и подтягивается через corepack, поэтому у всех разработчиков будет одна и та же. Режим PnP отключён (nodeLinker: node-modules), чтобы редакторы и инструменты (ESLint, TypeScript) работали без дополнительных настроек

## ? Выбор конфигурации ?

- module: ESNext и moduleResolution: bundler: код собирает Vite, а не Node, поэтому нужен режим для сборщиков. Прежний nodenext рассчитан на Node-библиотеки.
- noEmit: tsc только проверяет типы, JavaScript не генерирует, это делает Vite.
- strict: включает весь набор строгих проверок (запрет неявного any, проверка null и другое).
- noUncheckedIndexedAccess: элемент массива считается возможным undefined, поэтому нужно проверять его перед использованием.
- exactOptionalPropertyTypes: необязательное свойство нельзя явно присвоить как undefined.
- noUnusedLocals и noUnusedParameters: неиспользуемые переменные и параметры считаются ошибкой.
- verbatimModuleSyntax и isolatedModules: типы нужно импортировать через import type, это нужно сборщику, который обрабатывает файлы по одному.
- include: проверяются только src и vite.config.ts (если его ещё нет, это не проблема).

Конфигурация TypeScript. Включён strict и дополнительные флаги (noUncheckedIndexedAccess, exactOptionalPropertyTypes, noUnusedLocals), чтобы ошибки находились до запуска, а не в браузере. Режим модулей ESNext + moduleResolution: bundler выбран потому, что код собирает Vite. noEmit включён, так как JavaScript получается на этапе сборки, а tsc используется только для проверки типов (yarn typecheck). В include указаны только src и конфиг сборщика.