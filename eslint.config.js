// Импорт базовых правил JavaScript от создателей ESLint
import js from "@eslint/js";
// Импорт глобальных переменных среды (например, window, document, process)
import globals from "globals";
// Стандартный плагин для проверки правил хуков React (Rules of Hooks)
import reactHooks from "eslint-plugin-react-hooks";
// Плагин для поддержки технологии Fast Refresh в Vite (мгновенное обновление компонентов без перезагрузки)
import reactRefresh from "eslint-plugin-react-refresh";
// Основной инструмент для интеграции ESLint с компилятором TypeScript
import tseslint from "typescript-eslint";
// Утилиты для удобного создания конфигурации и настройки игнорирования файлов
import { defineConfig, globalIgnores } from "eslint/config";
// Новейший плагин для глубокой проверки логики React и его связки с TypeScript
import reactX from "eslint-plugin-react-x";
// Новейший плагин для проверки валидности браузерной верстки (JSX/DOM) в React
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  // Глобально игнорируем папку сборки, чтобы линтер не тратил время на готовый JavaScript
  globalIgnores(["dist"]),

  {
    // Применять эти правила только к файлам TypeScript и React-компонентам
    files: ["**/*.{ts,tsx}"],

    // Подключение готовых наборов правил (пресетов) от разных плагинов
    extends: [
      // Базовые рекомендуемые правила для чистого JavaScript
      js.configs.recommended,

      // ЗАМЕНИЛИ tseslint.configs.recommended НА ПРОДВИНУТЫЕ:
      // Продвинутые правила TypeScript с глубоким анализом типов данных (Type-Aware Linting)
      tseslint.configs.recommendedTypeChecked,
      // Дополнительные правила для поддержания единого стиля написания кода на TypeScript
      tseslint.configs.stylisticTypeChecked,

      // Стандартные правила для хуков React (запрет хуков внутри циклов и условий)
      reactHooks.configs.flat.recommended,
      // Специфичные требования Vite для корректной работы автоперезагрузки модулей
      reactRefresh.configs.vite,

      // Новые строгие правила логики React, оптимизированные под TypeScript
      reactX.configs["recommended-typescript"],
      // Правила для валидации HTML-разметки в React (поиск забытых key, правильные имена атрибутов)
      reactDom.configs.recommended,
    ],

    // Настройки окружения и парсеров кода
    languageOptions: {
      // Разрешаем использование глобальных браузерных переменных (window, document) без ошибок
      globals: globals.browser,

      // Связываем ESLint с конфигурационными файлами TypeScript
      parserOptions: {
        // Указываем линтеру, из каких файлов брать настройки типов проекта
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        // Задаем корневую папку проекта для правильного поиска путей
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
