import globals from "globals";

export default [
  {
    ignores: ["node_modules/**", ".vscode/**"]
  },
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        ...globals.browser,
        getScreenDetails: "readonly"
      }
    },
    // Os arquivos de js/ são scripts comuns que compartilham variáveis entre si
    // (ex.: C, S, $ e toast são usados em vários arquivos). Por isso o ESLint não
    // reclama de nomes "não definidos" ou "não usados" no nível de cima do arquivo;
    // quem confere se tudo se encaixa é o  npm run smoke .
    rules: {
      "no-unused-vars": ["warn", { vars: "local", argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-undef": "off",
      eqeqeq: ["warn", "smart"],
      "no-var": "warn",
      "prefer-const": "warn"
    }
  },
  {
    files: ["js/core.js", "js/biblioteca.js", "js/hinario.js", "js/devocionais.js"],
    languageOptions: {
      globals: { module: "writable" }
    },
    rules: { "no-var": "off" }
  },
  {
    files: ["sw.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        ...globals.worker,
        ...globals.serviceworker
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "warn"
    }
  },
  {
    files: ["test/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        ...globals.node
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "warn"
    }
  },
  {
    files: ["eslint.config.mjs", "scripts/**/*.mjs"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.node
      }
    }
  }
];
