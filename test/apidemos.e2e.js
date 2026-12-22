import { $, driver } from '@wdio/globals';
import assert from 'node:assert/strict';

const APP = 'io.appium.android.apis';

// чекаємо на елемент і натискаємо
async function tap(selector) {
  const el = await $(selector);
  await el.waitForDisplayed();
  await el.click();
}

describe('API Demos', () => {
  // кожен тест починається з головного меню
  beforeEach(async () => {
    await driver.terminateApp(APP);
    await driver.activateApp(APP);
  });

  it('Views: вводить назву країни в Auto Complete', async () => {
    await tap('~Views');
    await tap('~Auto Complete');
    await tap('~1. Screen Top');

    // 4 стратегії пошуку того самого поля
    const selectors = [
      `android=new UiSelector().resourceId("${APP}:id/edit")`, // UiAutomator
      `//*[@resource-id="${APP}:id/edit"]`,                    // XPath
      'android.widget.AutoCompleteTextView',                   // class name
      'android=new UiSelector().className("android.widget.AutoCompleteTextView")',
    ];

    for (const selector of selectors) {
      const field = await $(selector);
      await field.waitForDisplayed();
      await field.setValue('Ukraine');      // очищає поле і вводить текст
      assert.equal(await field.getText(), 'Ukraine', selector);
    }
  });

  it('Preference: зберігає введене ім’я WiFi', async () => {
    await tap('~Preference');
    await tap('~3. Preference dependencies');
    await tap('android=new UiSelector().resourceId("android:id/checkbox")');
    await tap('android=new UiSelector().text("WiFi settings")');

    const input = await $('android=new UiSelector().resourceId("android:id/edit")');
    await input.setValue('HomeNet');
    await tap('android=new UiSelector().resourceId("android:id/button1")'); // OK

    await tap('android=new UiSelector().text("WiFi settings")');
    assert.equal(await input.getText(), 'HomeNet');
  });

  it('App: відкриває і закриває діалог', async () => {
    await tap('~App');
    await tap('~Alert Dialogs');
    await tap(`android=new UiSelector().resourceId("${APP}:id/two_buttons")`);

    const title = await $('android=new UiSelector().resourceId("android:id/alertTitle")');
    await title.waitForDisplayed();
    assert.ok((await title.getText()).includes('Lorem ipsum'));

    await tap('android=new UiSelector().resourceId("android:id/button1")'); // OK
    await title.waitForExist({ reverse: true }); // чекаємо, поки зникне
    assert.equal(await title.isExisting(), false);
  });
});