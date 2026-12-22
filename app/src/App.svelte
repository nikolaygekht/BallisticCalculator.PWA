<!-- Boundary. The app's start page: its name, and — scaffolding of step 001-skeleton — the drop
     the library computed for its reference shot. No logic; every text from the string table. -->
<script lang="ts">
  import { t } from './strings';

  let { referenceDrop }: { referenceDrop: number } = $props();
</script>

<svelte:head>
  <title>{t('app.title')}</title>
</svelte:head>

<main>
  <h1>{t('app.title')}</h1>
  <p>
    <label for="reference-drop">{t('skeleton.drop500')}</label>
    <output id="reference-drop">{referenceDrop.toFixed(1)}</output>
  </p>
</main>
