// Docs page and examples: icon. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import IconSearch from '../../docs-kit/theme/builtins/IconSearch'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/two-tone"
import Demo1Source from "./demo/two-tone.tsx?raw"
import Demo2 from "./demo/custom"
import Demo2Source from "./demo/custom.tsx?raw"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Đồ hoạ vector có ngữ nghĩa." : "Semantic vector graphics."}</DocMarkdown>
      <DocMarkdown>{[vi ? "## Cách dùng\n\nIcon có sẵn trong `@fabi/ui` (import từ `@fabi/ui/icons`), chỉ cần cài một gói (cấu hình `.npmrc` một lần: xem **Bắt đầu › Cài đặt**):\n\n" : "## How to use\n\nIcons ship with `@fabi/ui` (import them from `@fabi/ui/icons`), so there is one package to install (set up `.npmrc` once: see **Getting Started › Installation**):\n\n", "```bash\nnpm install @fabi/ui@npm:@manhduc310520/fabi-ui\n```", vi ? "\n\n## Danh sách icon" : "\n\n## List of icons"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><IconSearch /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Ví dụ" : "## Examples"}</DocMarkdown>
      <DemoBox id="icon-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Import icon từ `@fabi/ui/icons`, tên component của icon với các theme khác nhau là tên icon cộng hậu tố là tên theme. Chỉ định thuộc tính `spin` để hiển thị animation xoay." : "Import icons from `@fabi/ui/icons`, component name of icons with different theme is the icon name suffixed by the theme name. Specify the `spin` property to show the spinning animation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="icon-demo-two-tone" title="Two-tone icon and colorful icon" of={TwoToneIconAndColorfulIcon} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt prop `twoToneColor` thành một màu chính cụ thể cho icon hai tông màu." : "You can set the `twoToneColor` prop to a specific primary color for two-tone icons."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="icon-demo-custom" title="Custom Icon" of={CustomIcon} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tạo một component React dùng lại được bằng `<Icon component={...} />`. Thuộc tính `component` nhận một component React render ra phần tử `svg`." : "Create a reusable React component by using `<Icon component={...} />`. The property `component` takes a React component that renders to a `svg` element."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Icon thông thường\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| className | className của Icon | string | - | × |\n| rotate | Xoay n độ (không hoạt động trên IE9) | number | - | × |\n| spin | Xoay icon kèm animation | boolean | false | × |\n| style | Các thuộc tính style của icon, như `fontSize` và `color` | CSSProperties | - | × |\n| twoToneColor | Chỉ hỗ trợ icon hai tông màu. Chỉ định màu chính, hoặc màu chính và màu phụ | string \\| \\[string, string] | - | × |\n\nChúng tôi vẫn có ba theme icon khác nhau, tên component icon là tên icon cộng hậu tố là tên theme.\n\n" : "## API\n\n### Common Icon\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| className | The className of Icon | string | - | × |\n| rotate | Rotate by n degrees (not working in IE9) | number | - | × |\n| spin | Rotate icon with animation | boolean | false | × |\n| style | The style properties of icon, like `fontSize` and `color` | CSSProperties | - | × |\n| twoToneColor | Only supports the two-tone icon. Specify the primary color, or primary and secondary colors | string \\| \\[string, string] | - | × |\n\nWe still have three different themes for icons, icon component name is the icon name suffixed by the theme name.\n\n", "```jsx\nimport { StarOutlined, StarFilled, StarTwoTone } from '@fabi/ui/icons';\n\n<StarOutlined />\n<StarFilled />\n<StarTwoTone twoToneColor=\"#eb2f96\" />\n```", vi ? "\n\n### Icon tuỳ chỉnh\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| component | Component dùng cho node gốc | ComponentType&lt;CustomIconComponentProps> | - | × |\n| rotate | Số độ xoay (không hoạt động trên IE9) | number | - | × |\n| spin | Xoay icon kèm animation | boolean | false | × |\n| style | Các thuộc tính style của icon, như `fontSize` và `color` | CSSProperties | - | × |\n\n### Về icon SVG\n\nIcon dùng SVG, không dùng font icon, nên có các lợi ích sau:\n\n- Dùng icon hoàn toàn offline, không phụ thuộc vào file font icon được host trên CDN (không còn ô vuông trống trong lúc tải và cũng không cần deploy file font icon ở local!)\n- Độ chính xác hiển thị cao hơn nhiều trên màn hình độ phân giải thấp\n- Có thể chọn màu icon\n- Không cần ghi đè style để thay đổi icon có sẵn, nhờ component cung cấp thêm nhiều props\n\n" : "\n\n### Custom Icon\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| component | The component used for the root node | ComponentType&lt;CustomIconComponentProps> | - | × |\n| rotate | Rotate degrees (not working in IE9) | number | - | × |\n| spin | Rotate icon with animation | boolean | false | × |\n| style | The style properties of icon, like `fontSize` and `color` | CSSProperties | - | × |\n\n### About SVG icons\n\nIcons are SVG, not an icon font. This has the following benefits:\n\n- Complete offline usage of icons, without dependency on a CDN-hosted font icon file (No more empty square during downloading and no need to deploy icon font files locally either!)\n- Much more display accuracy on lower-resolution screens\n- The ability to choose icon color\n- No need to change built-in icons with overriding styles by providing more props in component\n\n", "```jsx\nimport { MessageOutlined } from '@fabi/ui/icons';\n\n<MessageOutlined style={{ fontSize: '16px', color: '#08c' }} />;\n```", vi ? "\n\nTất cả icon đều render thành `<svg>`. Bạn vẫn có thể đặt `style` và `className` để chỉnh kích thước và màu của icon.\n\n" : "\n\nAll the icons will render to `<svg>`. You can still set `style` and `className` for size and color of icons.\n\n", "```jsx\n<Icon type=\"message\" style={{ fontSize: '16px', color: '#08c' }} theme=\"outlined\" />\n```", vi ? "\n\n### Đặt màu TwoTone\n\nKhi dùng icon hai tông màu, bạn có thể dùng các phương thức tĩnh `getTwoToneColor()` và `setTwoToneColor(colorString)` để chỉ định màu chính.\n\n" : "\n\n### Set TwoTone Color\n\nWhen using the two-tone icons, you can use the static methods `getTwoToneColor()` and `setTwoToneColor(colorString)` to specify the primary color.\n\n", "```jsx\nimport { getTwoToneColor, setTwoToneColor } from '@fabi/ui/icons';\n\nsetTwoToneColor('#eb2f96');\ngetTwoToneColor(); // #eb2f96\n```", vi ? "\n\n### Icon SVG tuỳ chỉnh\n\nBạn có thể import icon SVG như một component react bằng cách dùng `webpack` và [`@svgr/webpack`](https://www.npmjs.com/package/@svgr/webpack). Tham khảo `options` của `@svgr/webpack` [tại đây](https://github.com/smooth-code/svgr#options).\n\n" : "\n\n### Custom SVG Icon\n\nYou can import SVG icon as a react component by using `webpack` and [`@svgr/webpack`](https://www.npmjs.com/package/@svgr/webpack). `@svgr/webpack`'s `options` [reference](https://github.com/smooth-code/svgr#options).\n\n", "```js\n// webpack.config.js\nmodule.exports = {\n  // ... other config\n  test: /\\.svg(\\?v=\\d+\\.\\d+\\.\\d+)?$/,\n  use: [\n    {\n      loader: 'babel-loader',\n    },\n    {\n      loader: '@svgr/webpack',\n      options: {\n        babel: false,\n        icon: true,\n      },\n    },\n  ],\n};\n```", vi ? "\n\nBạn có thể import icon SVG như một component react bằng cách dùng `vite` và [`vite-plugin-svgr`](https://www.npmjs.com/package/vite-plugin-svgr). Tham khảo `options` của `@svgr/webpack` [tại đây](https://github.com/smooth-code/svgr#options).\n\n" : "\n\nYou can import SVG icon as a react component by using `vite` and [`vite-plugin-svgr`](https://www.npmjs.com/package/vite-plugin-svgr). `@svgr/webpack`'s `options` [reference](https://github.com/smooth-code/svgr#options).\n\n", "```js\n// vite.config.js\nexport default defineConfig(() => ({\n  // ... other config\n  plugins: [svgr({ svgrOptions: { icon: true } })],\n}));\n```", "\n\n", "```jsx\nimport React from 'react';\nimport Icon from '@fabi/ui/icons';\nimport MessageSvg from 'path/to/message.svg'; // path to your '*.svg' file.\n\n// import MessageSvg from 'path/to/message.svg?react'; // use vite path to your '*.svg?react' file.\nimport ReactDOM from 'react-dom/client';\n\n// in create-react-app:\n// import { ReactComponent as MessageSvg } from 'path/to/message.svg';\n\nReactDOM.createRoot(mountNode).render(<Icon component={MessageSvg} />);\n```", vi ? "\n\nComponent có các thuộc tính sau:\n\n| Thuộc tính | Mô tả | Kiểu | Chỉ đọc | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| className | Tên class đã được tính toán của phần tử `svg` | string | - | × |\n| fill | Định nghĩa màu dùng để tô phần tử `svg` | string | `currentColor` | × |\n| height | Chiều cao của phần tử `svg` | string \\| number | `1em` | × |\n| style | Style đã được tính toán của phần tử `svg` | CSSProperties | - | × |\n| width | Chiều rộng của phần tử `svg` | string \\| number | `1em` | × |\n\n## Design Token" : "\n\nThe following properties are available for the component:\n\n| Property | Description | Type | Readonly | Global Config |\n| --- | --- | --- | --- | --- |\n| className | The computed class name of the `svg` element | string | - | × |\n| fill | Define the color used to paint the `svg` element | string | `currentColor` | × |\n| height | The height of the `svg` element | string \\| number | `1em` | × |\n| style | The computed style of the `svg` element | CSSProperties | - | × |\n| width | The width of the `svg` element | string \\| number | `1em` | × |\n\n## Design Token"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Icon" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Tại sao style của icon đôi khi gây lỗi style toàn cục?\n\nKhi bật `layer`, style của icon có thể làm giảm ưu tiên của `@layer` chứa style component và khiến tất cả component bị style bất thường.\n\nVấn đề này có thể giải quyết bằng hai bước sau:\n\n1. import icon từ `@fabi/ui/icons` (có sẵn trong `@fabi/ui`).\n2. ngừng dùng các phương thức tĩnh của `message`, `Modal` và `notification`. Hãy dùng phiên bản hook hoặc instance do `App` cung cấp.\n\nNếu buộc phải dùng phương thức tĩnh, bạn có thể đặt bất kỳ component icon nào ngay bên dưới `App`, giúp tránh ảnh hưởng style do các phương thức tĩnh gây ra.\n\n" : "## FAQ\n\n### Why does icon style sometimes cause global style error?\n\nWhen enable `layer`, icon style may deprioritize the components' `@layer` and cause all components to be styled abnormally.\n\nThis problem can be resolved by two steps below:\n\n1. import the icons from `@fabi/ui/icons` (they ship with `@fabi/ui`).\n2. stop to use static methods of `message`, `Modal` and `notification`. use hooks version or `App` provided instance.\n\nIf you must use static methods, you can put any of icon components just under `App`, what helps to avoid style impact caused by static methods.\n\n", "```diff\n<StyleProvider layer>\n  <ConfigProvider>\n    <App>\n+     {/* any icon */}\n+     <RightOutlined />\n      {/* your pages */}\n    </App>\n  </ConfigProvider>\n</StyleProvider>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/General/Icon",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Đồ hoạ vector có ngữ nghĩa." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Import icon từ `@fabi/ui/icons`, tên component của icon với các theme khác nhau là tên icon cộng hậu tố là tên theme. Chỉ định thuộc tính `spin` để hiển thị animation xoay." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Two-tone icon and colorful icon */
export const TwoToneIconAndColorfulIcon: Story = {
  name: "Two-tone icon and colorful icon",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt prop `twoToneColor` thành một màu chính cụ thể cho icon hai tông màu." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Custom Icon */
export const CustomIcon: Story = {
  name: "Custom Icon",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tạo một component React dùng lại được bằng `<Icon component={...} />`. Thuộc tính `component` nhận một component React render ra phần tử `svg`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}
