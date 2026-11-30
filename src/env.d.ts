/// <reference types="astro/client" />
interface ImportMetaEnv {
  /** "true" builds the private review edition that includes draft (unapproved) content, clearly marked. */
  readonly PUBLIC_REVIEW_BUILD?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv; }
