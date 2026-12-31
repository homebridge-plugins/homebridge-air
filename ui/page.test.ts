import { openPage } from '@bwp91/plugin-ui-kit/testing'
import { afterEach, describe, expect, it, vi } from 'vitest'

import ui from './main.js'
import sample from './sample.js'

afterEach(() => {
  document.body.innerHTML = ''
})

function open(data = {}) {
  return openPage(ui, {
    ...sample,
    ...data,
  }, 'Air')
}

describe('the settings page', () => {
  it('keeps all settings as they were when a user looks around and saves', async () => {
    const { click, host } = await open()
    for (const { label } of [...ui.tabs, ui.tabs[0]]) {
      await click(label)
    }
    expect(host.save()).toEqual([
      { platform: 'Air', ...sample.config },
    ])
  })

  it('gives a new user the first settings', async () => {
    const { click, host } = await open({ config: undefined })
    await click('Continue →')
    expect(host.save()).toEqual([
      {
        platform: 'Air',
        ...{ name: 'Air', devices: [] },
      },
    ])
  })

  it('shows the details of a device', async () => {
    const { click, text } = await open()
    await click('My Devices')
    expect(text()).toContain('Serial Number51.5,-0.12')
    expect(text()).toContain('ModelAqicn')
    expect(text()).toContain('Firmware Version2.3.5')
  })
})

describe('the location tab', () => {
  async function openLocation(data = {}) {
    const opened = await open(data)
    await opened.click('Location')
    const fill = async (latitude: string, longitude: string, name = '') => {
      await opened.page.find('#location-latitude').setValue(latitude)
      await opened.page.find('#location-longitude').setValue(longitude)
      await opened.page.find('#location-name').setValue(name)
    }
    return { ...opened, fill }
  }

  it('opens first when there is no location yet', async () => {
    expect((await open()).page.find('[aria-current="page"]').text()).toBe('Settings')
    expect((await open({
      config: { name: 'Air' },
    })).page.find('[aria-current="page"]').text()).toBe('Location')
    const { click, page } = await open({ config: undefined })
    await click('Continue →')
    expect(page.find('[aria-current="page"]').text()).toBe('Location')
  })

  it('starts with an empty name, without an example', async () => {
    const { page } = await openLocation()
    // A greyed out place name reads as a value the location already has
    expect(page.find('#location-name').attributes('placeholder')).toBeUndefined()
    expect(page.find<HTMLInputElement>('#location-name').element.value).toBe('')
  })

  it('saves a location with its name, and then forgets the name', async () => {
    const { choose, click, fill, host, page } = await openLocation()
    await choose('Provider', 'AQICN (international)')
    await fill('48.85661234', '2.3522', ' Paris ')
    await click('Save to Config')
    expect(host.saved[0].devices).toEqual([
      ...sample.config.devices,
      {
        provider: 'aqicn',
        apiKey: '',
        latitude: 48.856612,
        longitude: 2.3522,
        configDeviceName: 'Paris',
      },
    ])
    // The next location must not get this name
    expect(page.find<HTMLInputElement>('#location-name').element.value).toBe('')
  })

  it('leaves the name out when it was not filled in', async () => {
    const { click, fill, host } = await openLocation({
      config: { name: 'Air' },
    })
    await fill('1', '2', '  ')
    await click('Save to Config')
    expect(host.saved[0].devices).toEqual([
      {
        provider: 'airnow',
        apiKey: '',
        latitude: 1,
        longitude: 2,
      },
    ])
  })

  it('does not save the same location twice, or one that is not complete', async () => {
    const { click, fill, host } = await openLocation()
    await fill('51.5', '-0.12')
    await click('Save to Config')
    expect(host.toasts.at(-1)!.type).toBe('warning')
    await fill('51.5', '')
    await click('Save to Config')
    expect(host.toasts.at(-1)!.type).toBe('error')
    expect(host.saved[0].devices).toEqual(sample.config.devices)
  })

  it('takes the location of the browser, and says why when it cannot', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const getCurrentPosition = vi.fn()
    vi.stubGlobal('navigator', {
      ...navigator,
      geolocation: { getCurrentPosition },
    })
    getCurrentPosition.mockImplementationOnce(found => found({
      coords: { latitude: 10.5, longitude: 20.5 },
    }))
    const { click, host, page } = await openLocation()
    await click('Use Current Location')
    expect(page.find<HTMLInputElement>('#location-latitude').element.value).toBe('10.5')
    getCurrentPosition.mockImplementationOnce((_, failed) => failed({ code: 1 }))
    await click('Use Current Location')
    expect(host.toasts.at(-1)!.message).toContain('User denied the request')
    vi.unstubAllGlobals()
  })
})
