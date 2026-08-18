# UI Testing Playground — Challenge Map

Every page listed on the [uitestingplayground.com](http://www.uitestingplayground.com/)
homepage has a dedicated page object and spec. This table maps each page to
the automation trap it demonstrates and the strategy used to handle it.

| Page               | Path              | Trap being tested                                                                                                | Spec                         |
| ------------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Dynamic ID         | `/dynamicid`      | Element `id` regenerates on every load                                                                           | `dynamic-id.spec.ts`         |
| Class Attribute    | `/classattr`      | Several elements share a class token; only one has it as the exact class value                                   | `class-attribute.spec.ts`    |
| Hidden Layers      | `/hiddenlayers`   | A visible button hides itself and reveals another element underneath                                             | `hidden-layers.spec.ts`      |
| Load Delay         | `/loaddelay`      | The whole page (including the target button) is slow to render                                                   | `load-delay.spec.ts`         |
| AJAX Data          | `/ajax`           | Content appears only after an asynchronous network request completes                                             | `ajax-data.spec.ts`          |
| Client Side Delay  | `/clientdelay`    | Content appears after a client-side timer, with no network activity to wait on                                   | `client-side-delay.spec.ts`  |
| Click              | `/click`          | A transient overlay can intercept a naive click                                                                  | `click.spec.ts`              |
| Text Input         | `/textinput`      | Typed input drives a dynamic label update                                                                        | `text-input.spec.ts`         |
| Scrollbars         | `/scrollbars`     | Target element is outside the visible scroll area                                                                | `scrollbars.spec.ts`         |
| Dynamic Table      | `/dynamictable`   | Data updates on a timer; two different renderings of the same value must stay in sync                            | `dynamic-table.spec.ts`      |
| Verify Text        | `/verifytext`     | Displayed text contains a non-breaking space that a naive string compare would miss                              | `verify-text.spec.ts`        |
| Progress Bar       | `/progressbar`    | A value changes continuously and must be sampled and stopped at the right moment                                 | `progress-bar.spec.ts`       |
| Visibility         | `/visibility`     | Elements become non-interactable through different CSS techniques (display, visibility, opacity, size, position) | `visibility.spec.ts`         |
| Sample App         | `/sampleapp`      | A minimal login flow with valid/invalid credential states                                                        | `sample-app.spec.ts`         |
| Mouse Over         | `/mouseover`      | An overlay blocks a blind click; hovering first is required                                                      | `mouse-over.spec.ts`         |
| Non-Breaking Space | `/nbsp`           | Two visually identical links differ only by a non-breaking vs. regular space                                     | `nbsp.spec.ts`               |
| Overlapped Element | `/overlapped`     | A floating panel overlaps a form field after scrolling                                                           | `overlapped-element.spec.ts` |
| Shadow DOM         | `/shadowdom`      | Target elements live inside a shadow root                                                                        | `shadow-dom.spec.ts`         |
| Alerts             | `/alerts`         | Native `alert()`/`confirm()` dialogs must be handled programmatically                                            | `alerts.spec.ts`             |
| File Upload        | `/upload`         | A real file must be attached and its name confirmed by the page                                                  | `file-upload.spec.ts`        |
| Animated Button    | `/animatedbutton` | The button's position animates before settling                                                                   | `animated-button.spec.ts`    |
| Disabled Input     | `/disabledinput`  | The field starts disabled and only becomes usable after a delay                                                  | `disabled-input.spec.ts`     |
| Auto Wait          | `/auto_wait`      | A new element appears, resizes, and becomes enabled in stages                                                    | `auto-wait.spec.ts`          |

## Why Playwright handles most of these traps for free

Playwright's actionability checks (visible, stable, receives events, enabled,
editable) run automatically before every interaction and retry until they
pass or the timeout elapses. That removes the need for manual polling in
several of the challenges above (Load Delay, Click, Animated Button,
Disabled Input, Auto Wait). The remaining challenges need an explicit
assertion or locator strategy because they test something Playwright's
default waiting doesn't cover on its own — e.g. distinguishing a
non-breaking space from a regular space, or picking the one element whose
class attribute is an _exact_ match rather than a _substring_ match.
