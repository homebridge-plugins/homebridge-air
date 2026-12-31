<script setup lang="ts">
import { UiCard } from '@bwp91/plugin-ui-kit'
</script>

<template>
  <UiCard title="Before You Continue">
    <ol class="uk-steps">
      <li>
        Choose the provider that you will use: <strong>AirNow</strong> (USA) or <strong>AQICN</strong> (international).
      </li>
      <li>
        For AirNow: create an account at
        <a href="https://docs.airnowapi.org/faq" target="_blank" rel="noreferrer noopener">docs.airnowapi.org/faq</a>,
        open <strong>Web Services</strong>, and copy the API key.
      </li>
      <li>
        For AQICN: copy a token from
        <a href="https://aqicn.org/data-platform/token/" target="_blank" rel="noreferrer noopener">aqicn.org/data-platform/token</a>.
      </li>
    </ol>
  </UiCard>
</template>
