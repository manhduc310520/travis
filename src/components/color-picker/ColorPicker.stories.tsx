// Docs page and examples: color-picker. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { ColorPicker } from '@fabi/ui'
import Demo0 from "./demo/base"
import Demo0Source from "./demo/base.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/controlled"
import Demo2Source from "./demo/controlled.tsx?raw"
import Demo3 from "./demo/line-gradient"
import Demo3Source from "./demo/line-gradient.tsx?raw"
import Demo4 from "./demo/text-render"
import Demo4Source from "./demo/text-render.tsx?raw"
import Demo5 from "./demo/disabled"
import Demo5Source from "./demo/disabled.tsx?raw"
import Demo6 from "./demo/disabled-alpha"
import Demo6Source from "./demo/disabled-alpha.tsx?raw"
import Demo7 from "./demo/allowClear"
import Demo7Source from "./demo/allowClear.tsx?raw"
import Demo8 from "./demo/trigger"
import Demo8Source from "./demo/trigger.tsx?raw"
import Demo9 from "./demo/trigger-event"
import Demo9Source from "./demo/trigger-event.tsx?raw"
import Demo10 from "./demo/format"
import Demo10Source from "./demo/format.tsx?raw"
import Demo11 from "./demo/presets"
import Demo11Source from "./demo/presets.tsx?raw"
import Demo12 from "./demo/panel-render"
import Demo12Source from "./demo/panel-render.tsx?raw"
import Demo13 from "./demo/style-class"
import Demo13Source from "./demo/style-class.tsx?raw"
import Demo14 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Cho phép xoá màu đã chọn"},"arrow":{"description":"Cấu hình cho mũi tên của popup"},"children":{"description":"Trigger của ColorPicker"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"defaultValue":{"description":"Giá trị mặc định của màu"},"defaultFormat":{"description":"Định dạng mặc định của màu"},"disabled":{"description":"Vô hiệu hoá ColorPicker"},"disabledAlpha":{"description":"Vô hiệu hoá Alpha"},"disabledFormat":{"description":"Vô hiệu hoá định dạng của màu"},"destroyOnHidden":{"description":"Có huỷ dom khi đóng hay không"},"format":{"description":"Định dạng của màu"},"mode":{"description":"Cấu hình màu đơn hoặc gradient"},"open":{"description":"Có hiển thị popup hay không"},"presets":{"description":"Các màu cài sẵn"},"placement":{"description":"Vị trí của popup","type":"Thiết kế của tham số placement giống với component Tooltips."},"panelRender":{"description":"Panel render tuỳ chỉnh"},"showText":{"description":"Hiển thị văn bản màu"},"size":{"description":"Đặt kích thước trigger"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"trigger":{"description":"Chế độ trigger của ColorPicker"},"value":{"description":"Giá trị của màu"},"onChange":{"description":"Hàm callback khi `value` thay đổi"},"onChangeComplete":{"description":"Được gọi khi kết thúc việc chọn màu. Sẽ không đổi màu hiển thị khi `value` được điều khiển bởi `onChangeComplete`"},"onFormatChange":{"description":"Hàm callback khi `format` thay đổi"},"onOpenChange":{"description":"Hàm callback khi `open` thay đổi"},"onClear":{"description":"Được gọi khi xoá"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để chọn màu." : "Used for color selection."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nDùng khi người dùng cần chọn màu tuỳ chỉnh.\n\n## Ví dụ" : "## When To Use\n\nUsed when the user needs to make a customized color selection.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="color-picker-demo-base" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản." : "Basic Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-size" title="Trigger size" of={TriggerSize} code={Demo1Source}>
        <DocMarkdown>{vi ? "FABi CMS Design System hỗ trợ ba kích thước trigger: nhỏ, mặc định và lớn.\n\nNếu muốn trigger lớn hoặc nhỏ, đặt thuộc tính `size` thành `large` hoặc `small` tương ứng. Bỏ qua thuộc tính `size` để dùng trigger cỡ mặc định." : "FABi CMS Design System supports three trigger sizes: small, default and large.\n\nIf a large or small trigger is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a trigger with the default size."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-controlled" title="controlled mode" of={ControlledMode} code={Demo2Source}>
        <DocMarkdown>{vi ? "Đặt component ở chế độ được điều khiển. Sẽ khoá màu hiển thị nếu được điều khiển bởi `onChangeComplete`." : "Set the component to controlled mode. Will lock the display color if controlled by `onChangeComplete`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-line-gradient" title="Line Gradient" of={LineGradient} code={Demo3Source}>
        <DocMarkdown>{vi ? "Đặt màu đơn hoặc màu gradient thông qua `mode`." : "Set the color to a single or a gradient color via `mode`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-text-render" title="Rendering Trigger Text" of={RenderingTriggerText} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hiển thị văn bản mặc định của trigger, có hiệu lực khi `showText` là `true`. Khi tuỳ chỉnh văn bản, có thể dùng `showText` như một function để trả về văn bản tuỳ chỉnh." : "Renders the default text of the trigger, effective when `showText` is `true`. When customizing text, you can use `showText` as a function to return custom text."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-disabled" title="Disable" of={Disable} code={Demo5Source}>
        <DocMarkdown>{vi ? "Đặt về trạng thái vô hiệu hoá." : "Set to disabled state."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-disabled-alpha" title="Disabled Alpha" of={DisabledAlpha} code={Demo6Source}>
        <DocMarkdown>{vi ? "Vô hiệu hoá alpha của màu." : "Disabled color alpha."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-allowclear" title="Clear Color" of={ClearColor} code={Demo7Source}>
        <DocMarkdown>{vi ? "Xoá màu." : "Clear Color."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-trigger" title="Custom Trigger" of={CustomTrigger} code={Demo8Source}>
        <DocMarkdown>{vi ? "Trigger tuỳ chỉnh cho bảng màu." : "Triggers for customizing color panels."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-trigger-event" title="Custom Trigger Event" of={CustomTriggerEvent} code={Demo9Source}>
        <DocMarkdown>{vi ? "Sự kiện kích hoạt bảng màu tuỳ chỉnh, cung cấp các lựa chọn `click` và `hover`." : "Triggers event for customizing color panels, provide options `click` and `hover`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-format" title="Color Format" of={ColorFormat} code={Demo10Source}>
        <DocMarkdown>{vi ? "Các định dạng mã hoá, hỗ trợ `HEX`, `HSB`, `RGB`." : "Encoding formats, support `HEX`, `HSB`, `RGB`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-presets" title="Preset Colors" of={PresetColors} code={Demo11Source}>
        <DocMarkdown>{vi ? "Đặt các màu cài sẵn cho color picker." : "Set the presets color of the color picker."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-panel-render" title="Custom Render Panel" of={CustomRenderPanel} code={Demo12Source}>
        <DocMarkdown>{vi ? "Render bảng điều khiển tuỳ ý thông qua `panelRender`." : "Rendering of the free control panel via `panelRender`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="color-picker-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo13Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của ColorPicker bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of ColorPicker by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| :-- | :-- | :-- | :-- | --- |\n| allowClear | Cho phép xoá màu đã chọn | boolean | false | × |\n| arrow | Cấu hình cho mũi tên của popup | `boolean \\| { pointAtCenter: boolean }` | true | ✓ |\n| children | Trigger của ColorPicker | React.ReactNode | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Giá trị mặc định của màu | [ColorType](#colortype) | - | × |\n| defaultFormat | Định dạng mặc định của màu | `rgb` \\| `hex` \\| `hsb` | `hex` | × |\n| disabled | Vô hiệu hoá ColorPicker | boolean | - | × |\n| disabledAlpha | Vô hiệu hoá Alpha | boolean | - | × |\n| disabledFormat | Vô hiệu hoá định dạng của màu | boolean | - | × |\n| destroyOnHidden | Có huỷ dom khi đóng hay không | `boolean` | false | × |\n| format | Định dạng của màu | `rgb` \\| `hex` \\| `hsb` | - | × |\n| mode | Cấu hình màu đơn hoặc gradient | `'single' \\| 'gradient' \\| ('single' \\| 'gradient')[]` | `single` | × |\n| open | Có hiển thị popup hay không | boolean | - | × |\n| presets | Các màu cài sẵn | [PresetColorType](#presetcolortype) | - | × |\n| placement | Vị trí của popup | Thiết kế của tham số placement giống với component `Tooltips`. | `bottomLeft` | × |\n| panelRender | Panel render tuỳ chỉnh | `(panel: React.ReactNode, extra: { components: { Picker: FC; Presets: FC } }) => React.ReactNode` | - | × |\n| showText | Hiển thị văn bản màu | boolean \\| `(color: Color) => React.ReactNode` | - | × |\n| size | Đặt kích thước trigger | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | Chế độ trigger của ColorPicker | `hover` \\| `click` | `click` | × |\n| value | Giá trị của màu | [ColorType](#colortype) | - | × |\n| onChange | Hàm callback khi `value` thay đổi | `(value: Color, css: string) => void` | - | × |\n| onChangeComplete | Được gọi khi kết thúc việc chọn màu. Sẽ không đổi màu hiển thị khi `value` được điều khiển bởi `onChangeComplete` | `(value: Color) => void` | - | × |\n| onFormatChange | Hàm callback khi `format` thay đổi | `(format: 'hex' \\| 'rgb' \\| 'hsb') => void` | - | × |\n| onOpenChange | Hàm callback khi `open` thay đổi | `(open: boolean) => void` | - | × |\n| onClear | Được gọi khi xoá | `() => void` | - | × |\n\n#### ColorType\n\n" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| :-- | :-- | :-- | :-- | --- |\n| allowClear | Allow clearing color selected | boolean | false | × |\n| arrow | Configuration for popup arrow | `boolean \\| { pointAtCenter: boolean }` | true | ✓ |\n| children | Trigger of ColorPicker | React.ReactNode | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Default value of color | [ColorType](#colortype) | - | × |\n| defaultFormat | Default format of color | `rgb` \\| `hex` \\| `hsb` | `hex` | × |\n| disabled | Disable ColorPicker | boolean | - | × |\n| disabledAlpha | Disable Alpha | boolean | - | × |\n| disabledFormat | Disable format of color | boolean | - | × |\n| destroyOnHidden | Whether destroy dom when close | `boolean` | false | × |\n| format | Format of color | `rgb` \\| `hex` \\| `hsb` | - | × |\n| mode | Configure single or gradient color | `'single' \\| 'gradient' \\| ('single' \\| 'gradient')[]` | `single` | × |\n| open | Whether to show popup | boolean | - | × |\n| presets | Preset colors | [PresetColorType](#presetcolortype) | - | × |\n| placement | Placement of popup | The design of the placement parameter is the same as the `Tooltips` component. | `bottomLeft` | × |\n| panelRender | Custom Render Panel | `(panel: React.ReactNode, extra: { components: { Picker: FC; Presets: FC } }) => React.ReactNode` | - | × |\n| showText | Show color text | boolean \\| `(color: Color) => React.ReactNode` | - | × |\n| size | Setting the trigger size | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| trigger | ColorPicker trigger mode | `hover` \\| `click` | `click` | × |\n| value | Value of color | [ColorType](#colortype) | - | × |\n| onChange | Callback when `value` is changed | `(value: Color, css: string) => void` | - | × |\n| onChangeComplete | Called when color pick ends. Will not change the display color when `value` controlled by `onChangeComplete` | `(value: Color) => void` | - | × |\n| onFormatChange | Callback when `format` is changed | `(format: 'hex' \\| 'rgb' \\| 'hsb') => void` | - | × |\n| onOpenChange | Callback when `open` is changed | `(open: boolean) => void` | - | × |\n| onClear | Called when clear | `() => void` | - | × |\n\n#### ColorType\n\n", "```typescript\ntype ColorType =\n  | string\n  | Color\n  | {\n      color: string;\n      percent: number;\n    }[];\n```", "\n\n#### PresetColorType\n\n", "```typescript\ntype PresetColorType = {\n  label: React.ReactNode;\n  defaultOpen?: boolean;\n  key?: React.Key;\n  colors: ColorType[];\n};\n```", vi ? "\n\n### Màu sắc\n\n| Thuộc tính | Mô tả | Kiểu |\n| :-- | :-- | :-- |\n| toCssString | Chuyển sang định dạng CSS hỗ trợ | `() => string` |\n| toHex | Chuyển sang chuỗi ký tự định dạng `hex`, kiểu trả về như: `1677ff` | `() => string` |\n| toHexString | Chuyển sang chuỗi màu định dạng `hex`, kiểu trả về như: `#1677ff` | `() => string` |\n| toHsb | Chuyển sang object `hsb` | `() => ({ h: number, s: number, b: number, a: number })` |\n| toHsbString | Chuyển sang chuỗi màu định dạng `hsb`, kiểu trả về như: `hsb(215, 91%, 100%)` | `() => string` |\n| toRgb | Chuyển sang object `rgb` | `() => ({ r: number, g: number, b: number, a: number })` |\n| toRgbString | Chuyển sang chuỗi màu định dạng `rgb`, kiểu trả về như: `rgb(22, 119, 255)` | `() => string` |\n\n## Semantic DOM" : "\n\n### Color\n\n| Property | Description | Type |\n| :-- | :-- | :-- |\n| toCssString | Convert to CSS support format | `() => string` |\n| toHex | Convert to `hex` format characters, the return type like: `1677ff` | `() => string` |\n| toHexString | Convert to `hex` format color string, the return type like: `#1677ff` | `() => string` |\n| toHsb | Convert to `hsb` object | `() => ({ h: number, s: number, b: number, a: number })` |\n| toHsbString | Convert to `hsb` format color string, the return type like: `hsb(215, 91%, 100%)` | `() => string` |\n| toRgb | Convert to `rgb` object | `() => ({ r: number, g: number, b: number, a: number })` |\n| toRgbString | Convert to `rgb` format color string, the return type like: `rgb(22, 119, 255)` | `() => string` |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo14 /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### Các câu hỏi về việc gán màu\n\nGiá trị của bộ chọn màu hỗ trợ cả giá trị màu dạng chuỗi lẫn object `Color` do bộ chọn tạo ra. Tuy nhiên, vì việc chuyển đổi qua lại giữa các chuỗi màu ở những định dạng khác nhau có sai số về độ chính xác, nên khuyến nghị dùng object `Color` do bộ chọn tạo ra cho thao tác gán giá trị trong các trường hợp được điều khiển, để tránh vấn đề độ chính xác, đảm bảo giá trị chính xác và bộ chọn hoạt động đúng như mong đợi." : "## FAQ\n\n### Questions about color assignment\n\nThe value of the color selector supports both string color values and selector-generated `Color` objects. However, since there is a precision error when converting color strings of different formats to each other, it is recommended to use selector-generated `Color` objects for assignment operations in controlled scenarios, so that the precision problem can be avoided and the values are guaranteed to be accurate and the selector can work as expected."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/ColorPicker",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để chọn màu." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"defaultValue":"#2f54eb"},
  argTypes: {"allowClear":{"description":"Allow clearing color selected","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"arrow":{"description":"Configuration for popup arrow","table":{"type":{"summary":"boolean | { pointAtCenter: boolean }"},"defaultValue":{"summary":"true"}},"control":{"type":"object"}},"children":{"description":"Trigger of ColorPicker","table":{"type":{"summary":"React.ReactNode"}},"control":false},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultValue":{"description":"Default value of color","table":{"type":{"summary":"ColorType"}},"control":false},"defaultFormat":{"description":"Default format of color","table":{"type":{"summary":"rgb | hex | hsb"},"defaultValue":{"summary":"hex"}},"control":{"type":"select"},"options":["rgb","hex","hsb"]},"disabled":{"description":"Disable ColorPicker","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"disabledAlpha":{"description":"Disable Alpha","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"disabledFormat":{"description":"Disable format of color","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"destroyOnHidden":{"description":"Whether destroy dom when close","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"format":{"description":"Format of color","table":{"type":{"summary":"rgb | hex | hsb"}},"control":{"type":"select"},"options":["rgb","hex","hsb"]},"mode":{"description":"Configure single or gradient color","table":{"type":{"summary":"'single' | 'gradient' | ('single' | 'gradient')[]"},"defaultValue":{"summary":"single"}},"control":{"type":"object"}},"open":{"description":"Whether to show popup","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"presets":{"description":"Preset colors","table":{"type":{"summary":"PresetColorType"}},"control":false},"placement":{"description":"Placement of popup","table":{"type":{"summary":"The design of the placement parameter is the same as the Tooltips component."},"defaultValue":{"summary":"bottomLeft"}},"control":false},"panelRender":{"description":"Custom Render Panel","table":{"type":{"summary":"(panel: React.ReactNode, extra: { components: { Picker: FC; Presets: FC } }) => React.ReactNode"}},"control":false},"showText":{"description":"Show color text","table":{"type":{"summary":"boolean | (color: Color) => React.ReactNode"}},"control":false},"size":{"description":"Setting the trigger size","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"trigger":{"description":"ColorPicker trigger mode","table":{"type":{"summary":"hover | click"},"defaultValue":{"summary":"click"}},"control":{"type":"select"},"options":["hover","click"]},"value":{"description":"Value of color","table":{"type":{"summary":"ColorType"}},"control":false},"onChange":{"description":"Callback when `value` is changed","table":{"type":{"summary":"(value: Color, css: string) => void"}},"action":"onChange"},"onChangeComplete":{"description":"Called when color pick ends. Will not change the display color when `value` controlled by `onChangeComplete`","table":{"type":{"summary":"(value: Color) => void"}},"action":"onChangeComplete"},"onFormatChange":{"description":"Callback when `format` is changed","table":{"type":{"summary":"(format: 'hex' | 'rgb' | 'hsb') => void"}},"action":"onFormatChange"},"onOpenChange":{"description":"Callback when `open` is changed","table":{"type":{"summary":"(open: boolean) => void"}},"action":"onOpenChange"},"onClear":{"description":"Called when clear","table":{"type":{"summary":"() => void"}},"action":"onClear"}},
  render: (args) => <ColorPicker {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[ColorPicker, 'ColorPicker']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic Usage */
export const BasicUsage: Story = {
  name: "Basic Usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Trigger size */
export const TriggerSize: Story = {
  name: "Trigger size",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "FABi CMS Design System hỗ trợ ba kích thước trigger: nhỏ, mặc định và lớn.\n\nNếu muốn trigger lớn hoặc nhỏ, đặt thuộc tính `size` thành `large` hoặc `small` tương ứng. Bỏ qua thuộc tính `size` để dùng trigger cỡ mặc định." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** controlled mode */
export const ControlledMode: Story = {
  name: "controlled mode",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Đặt component ở chế độ được điều khiển. Sẽ khoá màu hiển thị nếu được điều khiển bởi `onChangeComplete`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Line Gradient */
export const LineGradient: Story = {
  name: "Line Gradient",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Đặt màu đơn hoặc màu gradient thông qua `mode`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Rendering Trigger Text */
export const RenderingTriggerText: Story = {
  name: "Rendering Trigger Text",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị văn bản mặc định của trigger, có hiệu lực khi `showText` là `true`. Khi tuỳ chỉnh văn bản, có thể dùng `showText` như một function để trả về văn bản tuỳ chỉnh." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Disable */
export const Disable: Story = {
  name: "Disable",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Đặt về trạng thái vô hiệu hoá." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Disabled Alpha */
export const DisabledAlpha: Story = {
  name: "Disabled Alpha",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Vô hiệu hoá alpha của màu." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Clear Color */
export const ClearColor: Story = {
  name: "Clear Color",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Xoá màu." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Custom Trigger */
export const CustomTrigger: Story = {
  name: "Custom Trigger",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Trigger tuỳ chỉnh cho bảng màu." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Custom Trigger Event */
export const CustomTriggerEvent: Story = {
  name: "Custom Trigger Event",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Sự kiện kích hoạt bảng màu tuỳ chỉnh, cung cấp các lựa chọn `click` và `hover`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Color Format */
export const ColorFormat: Story = {
  name: "Color Format",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Các định dạng mã hoá, hỗ trợ `HEX`, `HSB`, `RGB`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Preset Colors */
export const PresetColors: Story = {
  name: "Preset Colors",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Đặt các màu cài sẵn cho color picker." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Custom Render Panel */
export const CustomRenderPanel: Story = {
  name: "Custom Render Panel",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Render bảng điều khiển tuỳ ý thông qua `panelRender`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của ColorPicker bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}
