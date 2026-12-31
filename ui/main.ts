import { basicFields, definePluginUi, devicesTab, settingsTab, supportTab } from '@bwp91/plugin-ui-kit'

import logo from '../branding/Homebridge_x_Air.svg'
import Intro from './Intro.vue'
import Location from './Location.vue'

export default definePluginUi({
  name: 'homebridge-air',
  logo: { src: logo, width: '60%' },
  firstConfig: { name: 'Air', devices: [] },
  intro: Intro,
  opens: config => config.devices?.length ? 'settings' : 'location',
  tabs: [
    {
      id: 'location',
      component: Location,
      keep: true,
      label: 'Location',
    },
    settingsTab(),
    devicesTab({ fields: basicFields }),
    supportTab(),
  ],
})
