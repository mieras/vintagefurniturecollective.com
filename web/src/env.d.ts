/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
/// <reference types="@sanity/astro/module" />

declare namespace App {
  interface Locals {
    /** true wanneer de pagina in de Presentation tool van de Studio bekeken wordt */
    visualEditing: boolean;
  }
}
