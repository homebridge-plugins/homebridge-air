import type { Sample } from '@bwp91/plugin-ui-kit/testing'

/** Made-up data for the tests and for `npm run ui:preview`. */
export default {
  config: {
    name: 'Air',
    devices: [
      {
        provider: 'aqicn',
        apiKey: 'secret',
        latitude: 51.5,
        longitude: '-0.12',
      },
    ],
  },
  accessories: [
    {
      UUID: '1',
      displayName: 'London',
      context: { serialNumber: '51.5,-0.12', model: 'Aqicn', firmwareRevision: '2.3.5' },
    },
  ],
} satisfies Sample
