// Docs page and examples: config-provider. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/locale"
import Demo0Source from "./demo/locale.tsx?raw"
import Demo1 from "./demo/direction"
import Demo1Source from "./demo/direction.tsx?raw"
import Demo2 from "./demo/size"
import Demo2Source from "./demo/size.tsx?raw"
import Demo3 from "./demo/theme"
import Demo3Source from "./demo/theme.tsx?raw"
import Demo4 from "./demo/wave"
import Demo4Source from "./demo/wave.tsx?raw"
import Demo5 from "./demo/holderRender"
import Demo5Source from "./demo/holderRender.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Cung cấp cấu hình thống nhất cho các component." : "Provide a uniform configuration support for components."}</DocMarkdown>
      <DocMarkdown>{[vi ? "## Cách dùng\n\nComponent này cung cấp cấu hình cho mọi React component nằm bên dưới thông qua [context API](https://react.dev/learn/passing-data-deeply-with-context). Trong cây render, tất cả component đều có thể truy cập cấu hình được cung cấp.\n\n" : "## Usage\n\nThis component provides a configuration to all React components underneath itself via the [context API](https://react.dev/learn/passing-data-deeply-with-context). In the render tree all components will have access to the provided config.\n\n", "```tsx\nimport React from 'react';\nimport { ConfigProvider } from '@fabi/ui';\n\n// ...\nconst Demo: React.FC = () => (\n  <ConfigProvider direction=\"rtl\">\n    <App />\n  </ConfigProvider>\n);\n\nexport default Demo;\n```", vi ? "\n\n### Content Security Policy\n\nMột số component dùng style động để tạo hiệu ứng wave. Bạn có thể cấu hình prop `csp` nếu Content Security Policy (CSP) được bật:\n\n" : "\n\n### Content Security Policy\n\nSome components use dynamic style to support wave effect. You can config `csp` prop if Content Security Policy (CSP) is enabled:\n\n", "```tsx\n<ConfigProvider csp={{ nonce: 'YourNonceCode' }}>\n  <Button>My Button</Button>\n</ConfigProvider>\n```", vi ? "\n\n## Ví dụ" : "\n\n## Examples"].join('')}</DocMarkdown>
      <DemoBox id="config-provider-demo-locale" title="Locale" of={Locale} code={Demo0Source}>
        <DocMarkdown>{vi ? "Các component cần hỗ trợ bản địa hoá được liệt kê ở đây, bạn có thể đổi ngôn ngữ trong demo." : "Components which need localization support are listed here, you can toggle the language in the demo."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="config-provider-demo-direction" title="Direction" of={Direction} code={Demo1Source}>
        <DocMarkdown>{vi ? "Các component hỗ trợ hướng rtl được liệt kê ở đây, bạn có thể đổi hướng trong demo." : "Components which support rtl direction are listed here, you can toggle the direction in the demo."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="config-provider-demo-size" title="Component size" of={ComponentSize} code={Demo2Source}>
        <DocMarkdown>{vi ? "Cấu hình kích thước mặc định của component." : "Config component default size."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="config-provider-demo-theme" title="Theme" of={Theme} code={Demo3Source}>
        <DocMarkdown>{vi ? "Chỉnh theme bằng prop `theme`." : "Modify theme by `theme` prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="config-provider-demo-wave" title="Custom Wave" of={CustomWave} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hiệu ứng wave tạo cảm giác sinh động. Dùng `component` để xác định component nào áp dụng." : "Wave effect brings dynamic. Use `component` to determine which component use it."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="config-provider-demo-holderrender" title="Static function" of={StaticFunction} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng `holderRender` để đặt `Provider` cho các phương thức tĩnh `message`,`modal`,`notification`." : "Use `holderRender` to set the `Provider` for the static methods `message`,`modal`,`notification`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| componentDisabled | Cấu hình `disabled` cho các component thư viện | boolean | - |\n| componentSize | Cấu hình kích thước cho các component thư viện | `small` \\| `medium` \\| `large` | - |\n| csp | Đặt cấu hình [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) config | { nonce: string } | - |\n| direction | Đặt hướng của layout. Xem [demo](#config-provider-demo-direction) | `ltr` \\| `rtl` | `ltr` |\n| getPopupContainer | Đặt container cho phần tử popup. Mặc định sẽ tạo một phần tử `div` trong `body` | `(trigger?: HTMLElement) => HTMLElement \\| ShadowRoot` | () => document.body |\n| getTargetContainer | Cấu hình container cuộn mục tiêu của Affix, Anchor | `() => HTMLElement \\| Window \\| ShadowRoot` | () => window |\n| iconPrefixCls | Đặt className tiền tố cho icon | string | `fabi-icon` |\n| locale | Cài đặt gói ngôn ngữ, bạn có thể tìm các gói trong @fabi/ui/locale | object | - |\n| popupMatchSelectWidth | Quyết định menu dropdown và ô select có cùng độ rộng hay không. Mặc định đặt `min-width` bằng ô nhập. Sẽ bỏ qua khi giá trị nhỏ hơn độ rộng của select. `false` sẽ tắt virtual scroll | boolean \\| number | - |\n| popupOverflow | Logic popup của các component dạng Select. Có thể đặt hiển thị trong viewport hoặc cuộn theo cửa sổ | 'viewport' \\| 'scroll' | 'viewport' |\n| prefixCls | Đặt className tiền tố | string | `fabi` |\n| renderEmpty | Đặt nội dung rỗng của các component. Tham khảo Empty | function(componentName: string): ReactNode | - |\n| theme | Đặt theme, tham khảo Customize Theme | Theme | - |\n| variant | Đặt variant cho các component nhập liệu | `outlined` \\| `filled` \\| `borderless` | - |\n| virtual | Tắt virtual scroll khi đặt là `false` | boolean | - |\n| warning | Cấu hình mức cảnh báo, khi `strict` là `false`, thông tin deprecated sẽ được gộp thành một thông báo duy nhất | { strict: boolean } | - |\n\n### ConfigProvider.config()\n\nCài đặt cấu hình tĩnh cho `Modal`, `Message`, `Notification`. Không có tác dụng với hooks.\n\n" : "## API\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| componentDisabled | Config the library's component `disabled` | boolean | - |\n| componentSize | Config the library's component size | `small` \\| `medium` \\| `large` | - |\n| csp | Set [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) config | { nonce: string } | - |\n| direction | Set direction of layout. See [demo](#config-provider-demo-direction) | `ltr` \\| `rtl` | `ltr` |\n| getPopupContainer | To set the container of the popup element. The default is to create a `div` element in `body` | `(trigger?: HTMLElement) => HTMLElement \\| ShadowRoot` | () => document.body |\n| getTargetContainer | Config Affix, Anchor scroll target container | `() => HTMLElement \\| Window \\| ShadowRoot` | () => window |\n| iconPrefixCls | Set icon prefix className | string | `fabi-icon` |\n| locale | Language package setting, you can find the packages in @fabi/ui/locale | object | - |\n| popupMatchSelectWidth | Determine whether the dropdown menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \\| number | - |\n| popupOverflow | Select like component popup logic. Can set to show in viewport or follow window scroll | 'viewport' \\| 'scroll' | 'viewport' |\n| prefixCls | Set prefix className | string | `fabi` |\n| renderEmpty | Set empty content of components. Ref Empty | function(componentName: string): ReactNode | - |\n| theme | Set theme, ref Customize Theme | Theme | - |\n| variant | Set variant of data entry components | `outlined` \\| `filled` \\| `borderless` | - |\n| virtual | Disable virtual scroll when set to `false` | boolean | - |\n| warning | Config warning level, when `strict` is `false`, it will aggregate deprecated information into a single message | { strict: boolean } | - |\n\n### ConfigProvider.config()\n\nSetting `Modal`, `Message`, `Notification` static config. Does not work on hooks.\n\n", "```tsx\nConfigProvider.config({\n  holderRender: (children) => (\n    <ConfigProvider\n      prefixCls=\"fabi\"\n      iconPrefixCls=\"fabi-icon\"\n      theme={{ token: { colorPrimary: 'red' } }}\n    >\n      {children}\n    </ConfigProvider>\n  ),\n});\n```", vi ? "\n\n### ConfigProvider.useConfig()\n\nLấy giá trị của `Provider` cha, chẳng hạn `DisabledContextProvider`, `SizeContextProvider`.\n\n" : "\n\n### ConfigProvider.useConfig()\n\nGet the value of the parent `Provider`, Such as `DisabledContextProvider`, `SizeContextProvider`.\n\n", "```jsx\nconst {\n  componentDisabled,\n  componentSize,\n} = ConfigProvider.useConfig();\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| componentDisabled | Trạng thái vô hiệu hoá của component thư viện | boolean | - |\n| componentSize | Trạng thái kích thước của component thư viện | `small` \\| `medium` \\| `large` | - |\n\n### Cấu hình component\n\nCác khoá cấu hình dưới đây đặt các prop chung cho component tương ứng hoặc các hiệu ứng toàn cục. Xem API liên quan để biết chi tiết:\n\n- `affix`: Affix\n- `alert`: Alert\n- `anchor`: Anchor\n- `app`: App\n- `avatar`: Avatar\n- `badge`: Badge\n- `borderBeam`: BorderBeam\n- `breadcrumb`: Breadcrumb\n- `button`: Button\n- `card`: Card\n- `cardMeta`: Card.Meta\n- `calendar`: Calendar\n- `carousel`: Carousel\n- `cascader`: Cascader\n- `checkbox`: Checkbox\n- `collapse`: Collapse\n- `colorPicker`: ColorPicker\n- `datePicker`: DatePicker\n- `rangePicker`: RangePicker\n- `descriptions`: Descriptions\n- `divider`: Divider\n- `drawer`: Drawer\n- `dropdown`: Dropdown\n- `empty`: Empty\n- `flex`: Flex\n- `floatButton`: FloatButton\n- `floatButtonGroup`: FloatButton.Group\n- `form`: Form\n- `image`: Image\n- `input`: Input\n- `inputNumber`: InputNumber\n- `otp`: Input.OTP\n- `inputPassword`: Input.Password\n- `inputSearch`: Input.Search\n- `textArea`: Input.TextArea\n- `layout`: Layout\n- `list`: List\n- `listy`: Listy\n- `masonry`: Masonry\n- `menu`: Menu\n- `mentions`: Mentions\n- `message`: Message\n- `modal`: Modal\n- `notification`: Notification\n- `pagination`: Pagination\n- `progress`: Progress\n- `radio`: Radio\n- `rate`: Rate\n- `result`: Result\n- `ribbon`: Badge.Ribbon\n- `skeleton`: Skeleton\n- `segmented`: Segmented\n- `select`: Select\n- `slider`: Slider\n- `switch`: Switch\n- `space`: Space\n- `splitter`: Splitter\n- `spin`: Spin\n- `statistic`: Statistic\n- `steps`: Steps\n- `table`: Table\n- `tabs`: Tabs\n- `tag`: Tag\n- `timeline`: Timeline\n- `timePicker`: TimePicker\n- `tour`: Tour\n- `tooltip`: Tooltip\n- `popover`: Popover\n- `popconfirm`: Popconfirm\n- `qrcode`: QRCode\n- `transfer`: Transfer\n- `tree`: Tree\n- `treeSelect`: TreeSelect\n- `typography`: Typography\n- `upload`: Upload\n- `watermark`: Watermark\n- `wave`: [WaveConfig](#waveconfig)\n\n### WaveConfig\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| disabled | Có tắt hiệu ứng wave hay không | boolean | false |\n| showEffect | Hiệu ứng wave tuỳ chỉnh | (node: HTMLElement, info: { className, token, component }) => void | - |\n| triggerType | Sự kiện kích hoạt hiệu ứng wave | `click` \\| `pointerdown` \\| `pointerup` \\| `mousedown` \\| `mouseup` | `click` |\n\n## Câu hỏi thường gặp\n\n### Modal báo lỗi khi đặt `getPopupContainer`?\n\nKhi bạn cấu hình `getPopupContainer` thành parentNode ở phạm vi toàn cục, Modal sẽ báo lỗi `triggerNode is undefined` vì nó không có triggerNode. Bạn có thể thử cách sửa bên dưới.\n\n" : "\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| componentDisabled | The library's component disabled state | boolean | - |\n| componentSize | The library's component size state | `small` \\| `medium` \\| `large` | - |\n\n### Component Config\n\nThe following config keys set common props for corresponding components or global effects. See the related APIs for details:\n\n- `affix`: Affix\n- `alert`: Alert\n- `anchor`: Anchor\n- `app`: App\n- `avatar`: Avatar\n- `badge`: Badge\n- `borderBeam`: BorderBeam\n- `breadcrumb`: Breadcrumb\n- `button`: Button\n- `card`: Card\n- `cardMeta`: Card.Meta\n- `calendar`: Calendar\n- `carousel`: Carousel\n- `cascader`: Cascader\n- `checkbox`: Checkbox\n- `collapse`: Collapse\n- `colorPicker`: ColorPicker\n- `datePicker`: DatePicker\n- `rangePicker`: RangePicker\n- `descriptions`: Descriptions\n- `divider`: Divider\n- `drawer`: Drawer\n- `dropdown`: Dropdown\n- `empty`: Empty\n- `flex`: Flex\n- `floatButton`: FloatButton\n- `floatButtonGroup`: FloatButton.Group\n- `form`: Form\n- `image`: Image\n- `input`: Input\n- `inputNumber`: InputNumber\n- `otp`: Input.OTP\n- `inputPassword`: Input.Password\n- `inputSearch`: Input.Search\n- `textArea`: Input.TextArea\n- `layout`: Layout\n- `list`: List\n- `listy`: Listy\n- `masonry`: Masonry\n- `menu`: Menu\n- `mentions`: Mentions\n- `message`: Message\n- `modal`: Modal\n- `notification`: Notification\n- `pagination`: Pagination\n- `progress`: Progress\n- `radio`: Radio\n- `rate`: Rate\n- `result`: Result\n- `ribbon`: Badge.Ribbon\n- `skeleton`: Skeleton\n- `segmented`: Segmented\n- `select`: Select\n- `slider`: Slider\n- `switch`: Switch\n- `space`: Space\n- `splitter`: Splitter\n- `spin`: Spin\n- `statistic`: Statistic\n- `steps`: Steps\n- `table`: Table\n- `tabs`: Tabs\n- `tag`: Tag\n- `timeline`: Timeline\n- `timePicker`: TimePicker\n- `tour`: Tour\n- `tooltip`: Tooltip\n- `popover`: Popover\n- `popconfirm`: Popconfirm\n- `qrcode`: QRCode\n- `transfer`: Transfer\n- `tree`: Tree\n- `treeSelect`: TreeSelect\n- `typography`: Typography\n- `upload`: Upload\n- `watermark`: Watermark\n- `wave`: [WaveConfig](#waveconfig)\n\n### WaveConfig\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| disabled | Whether to disable wave effect | boolean | false |\n| showEffect | Customized wave effect | (node: HTMLElement, info: { className, token, component }) => void | - |\n| triggerType | The event that triggers wave effect | `click` \\| `pointerdown` \\| `pointerup` \\| `mousedown` \\| `mouseup` | `click` |\n\n## FAQ\n\n### Modal throw error when setting `getPopupContainer`?\n\nWhen you config `getPopupContainer` to parentNode globally, Modal will throw error of `triggerNode is undefined` because it did not have a triggerNode. You can try the fix below.\n\n", "```diff\n <ConfigProvider\n-  getPopupContainer={triggerNode => triggerNode.parentNode}\n+  getPopupContainer={node => {\n+    if (node) {\n+      return node.parentNode;\n+    }\n+    return document.body;\n+  }}\n >\n   <App />\n </ConfigProvider>\n```", vi ? "\n\n### Tại sao prop của ConfigProvider (như `prefixCls` và `theme`) không ảnh hưởng đến ReactNode bên trong `message.info`, `notification.open`, `Modal.confirm`?\n\nthư viện sẽ tạo động một React instance bằng `ReactDOM.render` khi gọi các phương thức message, với context khác với context nơi code gốc nằm. Chúng tôi khuyến nghị dùng `useMessage`, `useNotification` và `useModal` thay cho các phương thức tĩnh của `message` / `notification` / `Modal`.\n\n### Locale không hoạt động với Vite ở chế độ production?\n\nỞ chế độ production của Vite, default export từ file cjs cần được dùng như sau: `enUS.default`. Vì vậy bạn có thể import trực tiếp locale từ thư mục `es/` như `import enUS from '@fabi/ui/es/locale/en_US'` để dev và production có cùng hành vi.\n\n### Độ ưu tiên của `prefixCls` (cái đứng trước bị cái đứng sau ghi đè)\n\n1. `ConfigProvider.config({ prefixCls: 'prefix-1' })`\n2. `ConfigProvider.config({ holderRender: (children) => <ConfigProvider prefixCls=\"prefix-2\">{children}</ConfigProvider> })`\n3. `message.config({ prefixCls: 'prefix-3' })`" : "\n\n### Why can't ConfigProvider props (like `prefixCls` and `theme`) affect ReactNode inside `message.info`, `notification.open`, `Modal.confirm`?\n\nThe library will dynamic create React instance by `ReactDOM.render` when call message methods. Whose context is different with origin code located context. We recommend `useMessage`, `useNotification` and `useModal` instead of the static `message` / `notification` / `Modal` methods.\n\n### Locale is not working with Vite in production mode?\n\nIn production mode of Vite, default exports from cjs file should be used like this: `enUS.default`. So you can directly import locale from `es/` directory like `import enUS from '@fabi/ui/es/locale/en_US'` to make dev and production have the same behavior.\n\n### `prefixCls` priority(The former is covered by the latter)\n\n1. `ConfigProvider.config({ prefixCls: 'prefix-1' })`\n2. `ConfigProvider.config({ holderRender: (children) => <ConfigProvider prefixCls=\"prefix-2\">{children}</ConfigProvider> })`\n3. `message.config({ prefixCls: 'prefix-3' })`"].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Other/ConfigProvider",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Cung cấp cấu hình thống nhất cho các component." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Locale */
export const Locale: Story = {
  name: "Locale",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Các component cần hỗ trợ bản địa hoá được liệt kê ở đây, bạn có thể đổi ngôn ngữ trong demo." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Direction */
export const Direction: Story = {
  name: "Direction",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Các component hỗ trợ hướng rtl được liệt kê ở đây, bạn có thể đổi hướng trong demo." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Component size */
export const ComponentSize: Story = {
  name: "Component size",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình kích thước mặc định của component." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Theme */
export const Theme: Story = {
  name: "Theme",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Chỉnh theme bằng prop `theme`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Custom Wave */
export const CustomWave: Story = {
  name: "Custom Wave",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hiệu ứng wave tạo cảm giác sinh động. Dùng `component` để xác định component nào áp dụng." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Static function */
export const StaticFunction: Story = {
  name: "Static function",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng `holderRender` để đặt `Provider` cho các phương thức tĩnh `message`,`modal`,`notification`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}
