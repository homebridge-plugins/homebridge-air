<script setup lang="ts">
/** Adds a place to the settings, by its coordinates. */
import { ButtonRow, changeConfig, copyText, FormField, getHost, NO_CHANGE, saveConfig, SelectBox, showError, UiCard, withSpinner } from '@bwp91/plugin-ui-kit'
import { reactive, ref } from 'vue'

const providers = [
  { text: 'AirNow (USA)', value: 'airnow' },
  { text: 'AQICN (international)', value: 'aqicn' },
]

const provider = ref('airnow')
// Starts empty, without an example: a greyed out place name looks like a name that the location already has
const name = ref('')
const place = reactive({ latitude: '', longitude: '' })

/** Six digits after the point is about 10 cm. The settings can also hold a number as text. */
function parseCoordinate(value: unknown): number {
  return Number.parseFloat(Number.parseFloat(String(value ?? '')).toFixed(6))
}

function useCurrentLocation(): void {
  if (!navigator.geolocation) {
    getHost().toast.error('Geolocation is not supported by this browser.', 'Error')
    return
  }
  getHost().showSpinner()
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    place.latitude = String(coords.latitude)
    place.longitude = String(coords.longitude)
    getHost().hideSpinner()
    getHost().toast.success('Location fetched successfully.', 'Success')
  }, (error) => {
    const reasons: Record<number, string> = {
      1: 'User denied the request for Geolocation.',
      2: 'Location information is unavailable.',
      3: 'The request to get user location timed out.',
    }
    getHost().hideSpinner()
    showError(`Error getting location: ${reasons[error.code] ?? 'An unknown error occurred.'}`)
  })
}

async function copy(label: string, text: string): Promise<void> {
  if (await copyText(text)) {
    getHost().toast.success(`${label} copied to clipboard.`, 'Success')
  } else {
    getHost().toast.error(`Error copying ${label.toLowerCase()}.`, 'Error')
  }
}

async function save(): Promise<void> {
  const latitude = parseCoordinate(place.latitude)
  const longitude = parseCoordinate(place.longitude)
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    getHost().toast.error('Please enter or fetch both latitude and longitude before saving.', 'Error')
    return
  }
  try {
    let isNew = true
    await withSpinner(async () => {
      await changeConfig((config) => {
        const devices: Record<string, unknown>[] = Array.isArray(config.devices)
          ? config.devices
          : []
        isNew = !devices.some(device => parseCoordinate(device.latitude) === latitude && parseCoordinate(device.longitude) === longitude)
        if (!isNew) {
          return NO_CHANGE
        }
        const configDeviceName = name.value.trim()
        devices.push({
          provider: provider.value,
          apiKey: '',
          latitude,
          longitude,
          // An empty name would count as a name, and the accessory would not be named after its station
          ...(configDeviceName
            ? { configDeviceName }
            : {}),
        })
        config.devices = devices
      })
      if (isNew) {
        await saveConfig()
      }
    })
    if (!isNew) {
      getHost().toast.warning('A device with these coordinates already exists in the config.', 'Warning')
      return
    }
    // The next location must not get this name by mistake
    name.value = ''
    getHost().toast.success('Location added to config successfully!', 'Success')
  } catch (error) {
    showError(error, 'Error saving to config')
  }
}
</script>

<template>
  <UiCard title="Add a Location" text="The plugin shows the air quality of each location that you add here.">
    <FormField v-slot="{ id }" label="Provider">
      <SelectBox :id="id" v-model="provider" label="Provider" :options="providers" />
    </FormField>
    <FormField v-slot="{ id }" label="Device Name" hint="Optional. Leave empty to be named after the station the provider reports on.">
      <input :id="id" v-model="name" type="text" class="form-control">
    </FormField>
    <FormField v-for="(label, key) in { latitude: 'Latitude', longitude: 'Longitude' }" :key="key" v-slot="{ id }" :label="label" required>
      <div class="input-group">
        <input :id="id" v-model="place[key]" type="text" class="form-control">
        <button type="button" class="btn btn-elegant" :aria-label="`Copy ${label}`" @click="copy(label, place[key])">
          Copy
        </button>
      </div>
    </FormField>
    <ButtonRow>
      <button type="button" class="btn btn-elegant" @click="useCurrentLocation">
        Use Current Location
      </button>
      <button type="button" class="btn btn-primary" @click="save">
        Save to Config
      </button>
    </ButtonRow>
  </UiCard>
</template>
