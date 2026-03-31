# Todo list app

This is a simple todo list app based resulting of following this [linkedin tutorial](https://www.linkedin.com/learning/building-modern-projects-with-react-24955170/let-s-build-modern-projects-with-react?dApp=215680278&leis=LAA&u=2217474).

The tutorial was fun and this app has some packages that were nice to work with so I am keeping this project as a souvenir.

The original code is not from me. The only thing I did was putting it on a TypeScript file (and also forgot to add types, yikes). Check the linkedin tutorial for credits and also if you want to check the course itself lmao.

## Remarks

To run the project it is necessary to install node and packages defined in the project. After installing node you should be able to install the packages by running

```powershell
npm install
```

After that, you should be able to run the frontend with

```powershell
npm run dev
```

---

The project depends on a backend server (`server.js`) to fetch and keep todo list items. This server have persistence only in memory so if the server crashes or explodes you are done-zo.

To run the server you have to install express first globally with this command.

```powershell
# was it -g? I forgot sorry
npm install -g express
```

Later, you would be able to run the server with this command

```powershell
# or whatever folder the file is in. This asumes the pwd is the root of the repo.
node .\server.js
```

### Possible problems

If the frontend can fetch the todos from the server, try to validate in which port/url the server is running and modify the `vite.config.ts` file. There is a proxy definition there because the frontend refers to the server as anything with `/api` prepended.

```ts
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        // this is the thing you should check out woag
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
```

---

# Original readme

The next section is the original readme from vite scaffolding

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
