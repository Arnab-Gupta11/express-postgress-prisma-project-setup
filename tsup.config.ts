import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/modules/**/*.ts"],
  format: ["esm"], 
  target: "esnext",
  outDir: "dist",
  
  // 🔥 ফিক্স: এটি ইএসএম ফরম্যাটের ফাইলকেও জাস্ট '.js' এক্সটেনশন দিয়ে সেভ করবে
  outExtension() {
    return {
      js: `.js`,
    }
  },

  clean: true,
  bundle: true,
  splitting: false,
  sourcemap: true,
  banner: {
    js: `
   import { createRequire } from 'module';
   const require = createRequire(import.meta.url);
  `,
  },
});
