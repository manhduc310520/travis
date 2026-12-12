// Docs page and examples: button. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import { Button } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/color-variant"
import Demo1Source from "./demo/color-variant.tsx?raw"
import Demo2 from "./demo/icon"
import Demo2Source from "./demo/icon.tsx?raw"
import Demo3 from "./demo/icon-placement"
import Demo3Source from "./demo/icon-placement.tsx?raw"
import Demo4 from "./demo/size"
import Demo4Source from "./demo/size.tsx?raw"
import Demo5 from "./demo/disabled"
import Demo5Source from "./demo/disabled.tsx?raw"
import Demo6 from "./demo/loading"
import Demo6Source from "./demo/loading.tsx?raw"
import Demo7 from "./demo/multiple"
import Demo7Source from "./demo/multiple.tsx?raw"
import Demo8 from "./demo/ghost"
import Demo8Source from "./demo/ghost.tsx?raw"
import Demo9 from "./demo/danger"
import Demo9Source from "./demo/danger.tsx?raw"
import Demo10 from "./demo/block"
import Demo10Source from "./demo/block.tsx?raw"
import Demo11 from "./demo/linear-gradient"
import Demo11Source from "./demo/linear-gradient.tsx?raw"
import Demo12 from "./demo/wave"
import Demo12Source from "./demo/wave.tsx?raw"
import Demo13 from "./demo/custom-disabled-bg"
import Demo13Source from "./demo/custom-disabled-bg.tsx?raw"
import Demo14 from "./demo/style-class"
import Demo14Source from "./demo/style-class.tsx?raw"
import Demo15 from "./demo/_semantic"

const css = ".site-button-ghost-wrapper {\n  padding: 16px;\n  background: #595959;\n}"

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"autoInsertSpace":{"description":"Mặc định chúng tôi thêm một khoảng trắng giữa hai ký tự tiếng Trung, có thể tắt bằng cách đặt `autoInsertSpace` là `false`."},"block":{"description":"Tuỳ chọn để button vừa khít với độ rộng của phần tử cha"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"color":{"description":"Đặt màu button"},"danger":{"description":"Cú pháp rút gọn. Đặt trạng thái danger của button. Sẽ theo `color` nếu có"},"disabled":{"description":"Trạng thái vô hiệu hoá của button"},"ghost":{"description":"Làm nền trong suốt và đảo ngược màu chữ và viền"},"href":{"description":"URL chuyển hướng của link button"},"htmlType":{"description":"Đặt `type` html gốc của `button`, xem: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type)"},"icon":{"description":"Đặt component icon của button"},"iconPlacement":{"description":"Đặt vị trí icon của button"},"loading":{"description":"Đặt trạng thái đang tải của button"},"loadingIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Đặt icon đang tải của button"},"onClick":{"description":"Đặt hàm xử lý sự kiện `click`"},"shape":{"description":"Có thể dùng để đặt hình dạng button"},"size":{"description":"Đặt kích thước button"},"styles":{"description":"Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"target":{"description":"Giống thuộc tính target của thẻ a, có tác dụng khi chỉ định href"},"type":{"description":"Cú pháp rút gọn. Đặt loại button. Sẽ theo `variant` & `color` nếu có"},"variant":{"description":"Đặt biến thể button"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để kích hoạt một thao tác." : "To trigger an operation."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nMột button đại diện cho một thao tác (hoặc một chuỗi thao tác). Nhấn vào button sẽ kích hoạt logic nghiệp vụ tương ứng.\n\nFABi CMS Design System cung cấp 5 loại button.\n\n- 🔵 Primary button: dùng cho hành động chính, mỗi khu vực có tối đa một primary button.\n- ⚪️ Default button: dùng cho một chuỗi hành động không có thứ tự ưu tiên.\n- 😶 Dashed button: thường dùng để thêm hành động.\n- 🔤 Text button: dùng cho hành động phụ nhất.\n- 🔗 Link button: dùng cho liên kết ngoài.\n\nVà thêm 4 thuộc tính khác.\n\n- 🔴 `danger`: dùng cho các hành động có rủi ro, như xoá hoặc cấp quyền.\n- 👻 `ghost`: dùng trong bối cảnh nền phức tạp, thường là trang chủ.\n- 🚫 `disabled`: dùng khi hành động không khả dụng.\n- 🔃 `loading`: thêm biểu tượng đang tải vào button, đồng thời tránh gửi nhiều lần.\n\n## Ví dụ" : "## When To Use\n\nA button means an operation (or a series of operations). Clicking a button will trigger its corresponding business logic.\n\nFABi CMS Design System provides 5 types of button.\n\n- 🔵 Primary button: used for the main action, there can be at most one primary button in a section.\n- ⚪️ Default button: used for a series of actions without priority.\n- 😶 Dashed button: commonly used for adding more actions.\n- 🔤 Text button: used for the most secondary action.\n- 🔗 Link button: used for external links.\n\nAnd 4 other properties additionally.\n\n- 🔴 `danger`: used for actions of risk, like deletion or authorization.\n- 👻 `ghost`: used in situations with complex background, home pages usually.\n- 🚫 `disabled`: used when actions are not available.\n- 🔃 `loading`: adds a loading spinner in button, avoids multiple submits too.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="button-demo-basic" title="Syntactic sugar" of={SyntacticSugar} code={Demo0Source}>
        <DocMarkdown>{vi ? "Thông qua cú pháp rút gọn `type`, dùng các style button định sẵn: button `primary`, `default`, `dashed`, `text` và `link`." : "Through the `type` syntactic sugar, use the preset button styles: `primary` buttons, `default` buttons, `dashed` buttons, `text` buttons, and `link` buttons."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-color-variant" title="Color & Variant" of={ColorVariant} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt đồng thời các thuộc tính `color` và `variant` để tạo ra nhiều biến thể button hơn." : "You can set the `color` and `variant` attributes at the same time can derive more variant buttons."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-icon" title="Icon" of={Icon} code={Demo2Source}>
        <DocMarkdown>{vi ? "Bạn có thể thêm icon bằng thuộc tính `icon`." : "You can add an icon using the `icon` property."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-icon-placement" title="Icon Placement" of={IconPlacement} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt vị trí icon của button bằng cách đặt `iconPlacement` là `start` hoặc `end`." : "You can set the position of a button's icon by setting the `iconPlacement` to `start` or `end` respectively."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-size" title="Size" of={Size} code={Demo4Source}>
        <DocMarkdown>{vi ? "FABi CMS Design System hỗ trợ ba kích thước button: small, medium và large.\n\nNếu cần button lớn hoặc nhỏ, đặt thuộc tính `size` là `large` hoặc `small`. Bỏ qua thuộc tính `size` để có button kích thước `medium` mặc định." : "FABi CMS Design System supports three sizes of buttons: small, medium and large.\n\nIf a large or small button is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a button with the default `medium` size."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-disabled" title="Disabled" of={Disabled} code={Demo5Source}>
        <DocMarkdown>{vi ? "Để đánh dấu một button là vô hiệu hoá, thêm thuộc tính `disabled` vào `Button`." : "To mark a button as disabled, add the `disabled` property to the `Button`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-loading" title="Loading" of={Loading} code={Demo6Source}>
        <DocMarkdown>{vi ? "Có thể thêm biểu tượng đang tải vào button bằng cách đặt thuộc tính `loading` cho `Button`. Dùng `loading.icon` để tuỳ chỉnh icon đang tải." : "A loading indicator can be added to a button by setting the `loading` property on the `Button`. The `loading.icon` can be used to customize the loading icon."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-multiple" title="Multiple Buttons" of={MultipleButtons} code={Demo7Source}>
        <DocMarkdown>{vi ? "Nếu cần nhiều button, chúng tôi khuyến nghị dùng 1 primary button + n button phụ. Nếu có hơn ba thao tác, bạn có thể gom bớt vào một Dropdown." : "If you need several buttons, we recommend that you use 1 primary button + n secondary buttons. If there are more than three operations, you can group some of them into a Dropdown."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-ghost" title="Ghost Button" of={GhostButton} code={Demo8Source}>
        <DocMarkdown>{vi ? "Thuộc tính `ghost` làm nền button trong suốt, thường dùng trên nền có màu." : "The `ghost` property will make a button's background transparent, this is commonly used in colored background."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-danger" title="Danger Buttons" of={DangerButtons} code={Demo9Source}>
      </DemoBox>
      <DemoBox id="button-demo-block" title="Block Button" of={BlockButton} code={Demo10Source}>
        <DocMarkdown>{vi ? "Thuộc tính `block` làm button vừa khít với độ rộng của phần tử cha." : "The `block` property will make a button fit to its parent width."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-linear-gradient" title="Gradient Button" of={GradientButton} code={Demo11Source}>
        <DocMarkdown>{vi ? "Button có nền gradient." : "Buttons with a gradient background."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-wave" title="Custom Wave" of={CustomWave} code={Demo12Source}>
        <DocMarkdown>{vi ? "Hiệu ứng wave (gợn sóng) tạo sự sinh động." : "Wave effect brings dynamic."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-custom-disabled-bg" title="Custom disabled backgroundColor" of={CustomDisabledBackgroundColor} code={Demo13Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh màu nền khi vô hiệu hoá (áp dụng cho type `default` và `dashed`)" : "Customize the background color with disable (applicable to type `default` and `dashed`)"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="button-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo14Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Button bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Button by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\nCác style button khác nhau được tạo ra bằng cách đặt các thuộc tính của Button. Thứ tự khuyến nghị: `type` -> `shape` -> `size` -> `loading` -> `disabled`.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| autoInsertSpace | Mặc định chúng tôi thêm một khoảng trắng giữa hai ký tự tiếng Trung, có thể tắt bằng cách đặt `autoInsertSpace` là `false`. | boolean | `true` | ✓ |\n| block | Tuỳ chọn để button vừa khít với độ rộng của phần tử cha | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| color | Đặt màu button | `default` \\| `primary` \\| `danger` \\| [PresetColors](#presetcolors) | `primary` when `variant=\"solid\"` | ✓ |\n| danger | Cú pháp rút gọn. Đặt trạng thái danger của button. Sẽ theo `color` nếu có | boolean | false | × |\n| disabled | Trạng thái vô hiệu hoá của button | boolean | false | × |\n| ghost | Làm nền trong suốt và đảo ngược màu chữ và viền | boolean | false | × |\n| href | URL chuyển hướng của link button | string | - | × |\n| htmlType | Đặt `type` html gốc của `button`, xem: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type) | `submit` \\| `reset` \\| `button` | `button` | × |\n| icon | Đặt component icon của button | ReactNode | - | × |\n| iconPlacement | Đặt vị trí icon của button | `start` \\| `end` | `start` | × |\n| loading | Đặt trạng thái đang tải của button | boolean \\| { delay: number, icon: ReactNode } | false | × |\n| loadingIcon | (Chỉ hỗ trợ cấu hình chung) Đặt icon đang tải của button | ReactNode | `<LoadingOutlined />` | ✓ |\n| onClick | Đặt hàm xử lý sự kiện `click` | (event: React.MouseEvent&lt;HTMLElement, MouseEvent>) => void | - | × |\n| shape | Có thể dùng để đặt hình dạng button | `default` \\| `circle` \\| `round` | `default` | ✓ |\n| size | Đặt kích thước button | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| target | Giống thuộc tính target của thẻ a, có tác dụng khi chỉ định href | string | - | × |\n| type | Cú pháp rút gọn. Đặt loại button. Sẽ theo `variant` & `color` nếu có | `primary` \\| `dashed` \\| `link` \\| `text` \\| `default` | `default` | × |\n| variant | Đặt biến thể button | `outlined` \\| `dashed` \\| `solid` \\| `filled` \\| `text` \\| `link` | - | ✓ |\n\nNhận tất cả các props mà button gốc hỗ trợ.\n\n### PresetColors\n\n> type PresetColors = 'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'pink' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold';\n\n## Semantic DOM" : "## API\n\nDifferent button styles generated by setting Button properties. The recommended order is: `type` -> `shape` -> `size` -> `loading` -> `disabled`.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| autoInsertSpace | We add a space between two Chinese characters by default, which removed by setting `autoInsertSpace` to `false`. | boolean | `true` | ✓ |\n| block | Option to fit button width to its parent width | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| color | Set button color | `default` \\| `primary` \\| `danger` \\| [PresetColors](#presetcolors) | `primary` when `variant=\"solid\"` | ✓ |\n| danger | Syntactic sugar. Set the danger status of button. will follow `color` if provided | boolean | false | × |\n| disabled | Disabled state of button | boolean | false | × |\n| ghost | Make background transparent and invert text and border colors | boolean | false | × |\n| href | Redirect url of link button | string | - | × |\n| htmlType | Set the original html `type` of `button`, see: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type) | `submit` \\| `reset` \\| `button` | `button` | × |\n| icon | Set the icon component of button | ReactNode | - | × |\n| iconPlacement | Set the icon position of button | `start` \\| `end` | `start` | × |\n| loading | Set the loading status of button | boolean \\| { delay: number, icon: ReactNode } | false | × |\n| loadingIcon | (Only supports global configuration) Set the loading icon of button | ReactNode | `<LoadingOutlined />` | ✓ |\n| onClick | Set the handler to handle `click` event | (event: React.MouseEvent&lt;HTMLElement, MouseEvent>) => void | - | × |\n| shape | Can be used to set button shape | `default` \\| `circle` \\| `round` | `default` | ✓ |\n| size | Set the size of button | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| target | Same as target attribute of a, works when href is specified | string | - | × |\n| type | Syntactic sugar. Set button type. Will follow `variant` & `color` if provided | `primary` \\| `dashed` \\| `link` \\| `text` \\| `default` | `default` | × |\n| variant | Set button variant | `outlined` \\| `dashed` \\| `solid` \\| `filled` \\| `text` \\| `link` | - | ✓ |\n\nIt accepts all props which native buttons support.\n\n### PresetColors\n\n> type PresetColors = 'blue' | 'purple' | 'cyan' | 'green' | 'magenta' | 'pink' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' | 'gold';\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo15 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Button" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Chọn type hay color & variant?\n\nType về bản chất là cú pháp rút gọn cho color và variant. Bên trong nó cung cấp một bộ ánh xạ giữa color và variant cho từng type. Nếu cả hai cùng tồn tại, color và variant sẽ được ưu tiên dùng.\n\n" : "## FAQ\n\n### How to choose type and color & variant?\n\nType is essentially syntactic sugar for colors and variants. It internally provides a set of mapping relationships between colors and variants for the type. If both exist at the same time, the colors and variants will be used first.\n\n", "```jsx\n<Button type=\"primary\">click</Button>\n```", vi ? "\n\nTương đương\n\n" : "\n\nEquivalent\n\n", "```jsx\n<Button color=\"primary\" variant=\"solid\">\n  click\n</Button>\n```", vi ? "\n\n### Làm sao tắt hiệu ứng wave khi nhấn?\n\nNếu không cần tính năng này, bạn có thể đặt `disabled` của `wave` trong ConfigProvider là `true`.\n\n" : "\n\n### How to close the click wave effect?\n\nIf you don't need this feature, you can set `disabled` of `wave` in ConfigProvider as `true`.\n\n", "```jsx\n<ConfigProvider wave={{ disabled: true }}>\n  <Button>click</Button>\n</ConfigProvider>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/General/Button",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để kích hoạt một thao tác." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"children":"Button","type":"primary", onClick: fn()},
  argTypes: {"autoInsertSpace":{"description":"We add a space between two Chinese characters by default, which removed by setting `autoInsertSpace` to `false`.","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"block":{"description":"Option to fit button width to its parent width","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"color":{"description":"Set button color","table":{"type":{"summary":"default | primary | danger | PresetColors"},"defaultValue":{"summary":"primary when variant=\"solid\""}},"control":false},"danger":{"description":"Syntactic sugar. Set the danger status of button. will follow `color` if provided","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"disabled":{"description":"Disabled state of button","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"ghost":{"description":"Make background transparent and invert text and border colors","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"href":{"description":"Redirect url of link button","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"htmlType":{"description":"Set the original html `type` of `button`, see: [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#type)","table":{"type":{"summary":"submit | reset | button"},"defaultValue":{"summary":"button"}},"control":{"type":"select"},"options":["submit","reset","button"]},"icon":{"description":"Set the icon component of button","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"iconPlacement":{"description":"Set the icon position of button","table":{"type":{"summary":"start | end"},"defaultValue":{"summary":"start"}},"control":{"type":"select"},"options":["start","end"]},"loading":{"description":"Set the loading status of button","table":{"type":{"summary":"boolean | { delay: number, icon: ReactNode }"},"defaultValue":{"summary":"false"}},"control":{"type":"object"}},"loadingIcon":{"description":"(Only supports global configuration) Set the loading icon of button","table":{"type":{"summary":"ReactNode"},"defaultValue":{"summary":"<LoadingOutlined />"}},"control":{"type":"text"}},"onClick":{"description":"Set the handler to handle `click` event","table":{"type":{"summary":"(event: React.MouseEvent<HTMLElement, MouseEvent>) => void"}},"action":"onClick"},"shape":{"description":"Can be used to set button shape","table":{"type":{"summary":"default | circle | round"},"defaultValue":{"summary":"default"}},"control":{"type":"select"},"options":["default","circle","round"]},"size":{"description":"Set the size of button","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"target":{"description":"Same as target attribute of a, works when href is specified","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"type":{"description":"Syntactic sugar. Set button type. Will follow `variant` & `color` if provided","table":{"type":{"summary":"primary | dashed | link | text | default"},"defaultValue":{"summary":"default"}},"control":{"type":"select"},"options":["primary","dashed","link","text","default"]},"variant":{"description":"Set button variant","table":{"type":{"summary":"outlined | dashed | solid | filled | text | link"}},"control":{"type":"select"},"options":["outlined","dashed","solid","filled","text","link"]}},
  render: (args) => <Button {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Button, 'Button']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    await step('Clicking the button fires onClick', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Button' }))
      await expect(args.onClick).toHaveBeenCalledTimes(1)
    })
  },
}

/** Syntactic sugar */
export const SyntacticSugar: Story = {
  name: "Syntactic sugar",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Thông qua cú pháp rút gọn `type`, dùng các style button định sẵn: button `primary`, `default`, `dashed`, `text` và `link`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Color & Variant */
export const ColorVariant: Story = {
  name: "Color & Variant",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt đồng thời các thuộc tính `color` và `variant` để tạo ra nhiều biến thể button hơn." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Icon */
export const Icon: Story = {
  name: "Icon",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể thêm icon bằng thuộc tính `icon`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Icon Placement */
export const IconPlacement: Story = {
  name: "Icon Placement",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt vị trí icon của button bằng cách đặt `iconPlacement` là `start` hoặc `end`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "FABi CMS Design System hỗ trợ ba kích thước button: small, medium và large.\n\nNếu cần button lớn hoặc nhỏ, đặt thuộc tính `size` là `large` hoặc `small`. Bỏ qua thuộc tính `size` để có button kích thước `medium` mặc định." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Để đánh dấu một button là vô hiệu hoá, thêm thuộc tính `disabled` vào `Button`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Loading */
export const Loading: Story = {
  name: "Loading",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Có thể thêm biểu tượng đang tải vào button bằng cách đặt thuộc tính `loading` cho `Button`. Dùng `loading.icon` để tuỳ chỉnh icon đang tải." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Multiple Buttons */
export const MultipleButtons: Story = {
  name: "Multiple Buttons",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Nếu cần nhiều button, chúng tôi khuyến nghị dùng 1 primary button + n button phụ. Nếu có hơn ba thao tác, bạn có thể gom bớt vào một Dropdown." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Ghost Button */
export const GhostButton: Story = {
  name: "Ghost Button",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Thuộc tính `ghost` làm nền button trong suốt, thường dùng trên nền có màu." },
      source: { code: Demo8Source, language: 'tsx' },
    },
    // a11y exception: ghost buttons show coloured text on a dark backdrop by design
    a11y: { config: { rules: [{"id":"color-contrast","enabled":false}] } },
  },
}

/** Danger Buttons */
export const DangerButtons: Story = {
  name: "Danger Buttons",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "" },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Block Button */
export const BlockButton: Story = {
  name: "Block Button",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Thuộc tính `block` làm button vừa khít với độ rộng của phần tử cha." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Gradient Button */
export const GradientButton: Story = {
  name: "Gradient Button",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Button có nền gradient." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Custom Wave */
export const CustomWave: Story = {
  name: "Custom Wave",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Hiệu ứng wave (gợn sóng) tạo sự sinh động." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Custom disabled backgroundColor */
export const CustomDisabledBackgroundColor: Story = {
  name: "Custom disabled backgroundColor",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh màu nền khi vô hiệu hoá (áp dụng cho type `default` và `dashed`)" },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Button bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}
