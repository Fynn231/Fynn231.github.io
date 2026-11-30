/// <reference types="astro/client" />
interface ImportMetaEnv {
  /** "true" builds the private review edition that includes draft (unapproved) content, clearly marked. */
  readonly PUBLIC_REVIEW_BUILD?: string;
  /** Test builds only: adds a fixture radio station served by Playwright route interception. */
  readonly PUBLIC_AUDIO_FIXTURE?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv; }
