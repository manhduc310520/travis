// Docs page and examples: radio. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Radio } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/disabled"
import Demo1Source from "./demo/disabled.tsx?raw"
import Demo2 from "./demo/radiogroup"
import Demo2Source from "./demo/radiogroup.tsx?raw"
import Demo3 from "./demo/radiogroup-more"
import Demo3Source from "./demo/radiogroup-more.tsx?raw"
import Demo4 from "./demo/radiogroup-block"
import Demo4Source from "./demo/radiogroup-block.tsx?raw"
import Demo5 from "./demo/radiogroup-options"
import Demo5Source from "./demo/radiogroup-options.tsx?raw"
import Demo6 from "./demo/radiobutton"
import Demo6Source from "./demo/radiobutton.tsx?raw"
import Demo7 from "./demo/radiogroup-with-name"
import Demo7Source from "./demo/radiogroup-with-name.tsx?raw"
import Demo8 from "./demo/size"
import Demo8Source from "./demo/size.tsx?raw"
import Demo9 from "./demo/radiobutton-solid"
import Demo9Source from "./demo/radiobutton-solid.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"checked":{"description":"Chỉ định radio có được chọn hay không"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"defaultChecked":{"description":"Chỉ định trạng thái ban đầu: radio có được chọn hay không"},"disabled":{"description":"Vô hiệu hoá radio"},"styles":{"description":"Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"value":{"description":"So sánh theo value để xác định radio có được chọn hay không"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để chọn một trạng thái duy nhất trong nhiều tuỳ chọn." : "Used to select a single state from multiple options."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{[vi ? "## Khi nào dùng\n\n- Dùng để chọn một trạng thái duy nhất trong nhiều tuỳ chọn.\n- Khác với Select, Radio hiển thị sẵn cho người dùng và giúp dễ so sánh các lựa chọn, nghĩa là không nên có quá nhiều tuỳ chọn.\n\n" : "## When To Use\n\n- Used to select a single state from multiple options.\n- The difference from Select is that Radio is visible to the user and can facilitate the comparison of choice, which means there shouldn't be too many of them.\n\n", "```tsx\n// When use Radio.Group, recommended ✅\nreturn (\n  <Radio.Group\n    value={value}\n    options={[\n      { value: 1, label: 'A' },\n      { value: 2, label: 'B' },\n      { value: 3, label: 'C' },\n    ]}\n  />\n);\n\n// Not recommended 🙅🏼‍♀️\nreturn (\n  <Radio.Group value={value}>\n    <Radio value={1}>A</Radio>\n    <Radio value={2}>B</Radio>\n    <Radio value={3}>C</Radio>\n  </Radio.Group>\n);\n```", vi ? "\n\n## Ví dụ" : "\n\n## Examples"].join('')}</DocMarkdown>
      <DemoBox id="radio-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "The simplest use."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-disabled" title="disabled" of={Disabled} code={Demo1Source}>
        <DocMarkdown>{vi ? "Radio không khả dụng." : "Radio unavailable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiogroup" title="Radio Group" of={RadioGroup} code={Demo2Source}>
        <DocMarkdown>{vi ? "Một nhóm component radio." : "A group of radio components."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiogroup-more" title="Vertical Radio.Group" of={VerticalRadioGroup} code={Demo3Source}>
        <DocMarkdown>{vi ? "Radio.Group dọc, với nhiều radio hơn." : "Vertical Radio.Group, with more radios."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiogroup-block" title="Block Radio.Group" of={BlockRadioGroup} code={Demo4Source}>
        <DocMarkdown>{vi ? "Thuộc tính `block` làm Radio.Group vừa khít với độ rộng của phần tử cha." : "The `block` property will make a Radio.Group fit to its parent width."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiogroup-options" title="Radio.Group group - optional" of={RadioGroupGroupOptional} code={Demo5Source}>
        <DocMarkdown>{vi ? "Render các radio bằng cách cấu hình `options`. Kiểu radio cũng có thể được đặt qua tham số `optionType`." : "Render radios by configuring `options`. Radio type can also be set through the `optionType` parameter."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiobutton" title="radio style" of={RadioStyle} code={Demo6Source}>
        <DocMarkdown>{vi ? "Kết hợp các radio theo kiểu nút." : "The combination of radio button style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiogroup-with-name" title="Radio.Group with name" of={RadioGroupWithName} code={Demo7Source}>
        <DocMarkdown>{vi ? "Truyền thuộc tính `name` cho tất cả `input[type=\"radio\"]` trong cùng một Radio.Group. Thường dùng để trình duyệt coi Radio.Group của bạn là một \"nhóm\" thực sự và giữ nguyên hành vi mặc định. Ví dụ, dùng phím mũi tên trái/phải trên bàn phím để đổi lựa chọn trong cùng một Radio.Group." : "Passing the `name` property to all `input[type=\"radio\"]` that are in the same Radio.Group. It is usually used to let the browser see your Radio.Group as a real \"group\" and keep the default behavior. For example, using left/right keyboard arrow to change your selection that in the same Radio.Group."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-size" title="Size" of={Size} code={Demo8Source}>
        <DocMarkdown>{vi ? "Có ba kích thước: large, medium và small. Có thể phối hợp với ô nhập liệu." : "There are three sizes available: large, medium, and small. It can coordinate with input box."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-radiobutton-solid" title="Solid radio button" of={SolidRadioButton} code={Demo9Source}>
        <DocMarkdown>{vi ? "Kiểu nút radio đặc (solid)." : "Solid radio button style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="radio-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của radio bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of radio by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>clsx</code></p>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Radio/Radio.Button\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| checked | Chỉ định radio có được chọn hay không | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultChecked | Chỉ định trạng thái ban đầu: radio có được chọn hay không | boolean | false | × |\n| disabled | Vô hiệu hoá radio | boolean | false | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| value | So sánh theo value để xác định radio có được chọn hay không | any | - | × |\n\n### Radio.Group\n\nRadio group có thể bao một nhóm `Radio`.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| block | Tuỳ chọn để RadioGroup vừa khít với độ rộng của phần tử cha | boolean | false |\n| buttonStyle | Kiểu style của nút radio | `outline` \\| `solid` | `outline` |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| defaultValue | Giá trị được chọn mặc định | any | - |\n| disabled | Vô hiệu hoá tất cả các nút radio | boolean | false |\n| name | Thuộc tính `name` của tất cả `input[type=\"radio\"]` con. Nếu không đặt, sẽ dùng một tên được tạo ngẫu nhiên | string | - |\n| options | Đặt các tuỳ chọn con | string\\[] \\| number\\[] \\| Array&lt;[CheckboxOptionType](#checkboxoptiontype)> | - |\n| optionType | Đặt optionType của Radio | `default` \\| `button` | `default` |\n| orientation | Hướng | `horizontal` \\| `vertical` | `horizontal` |\n| size | Kích thước của radio kiểu nút | `large` \\| `medium` \\| `small` | - |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| value | Dùng để đặt giá trị đang được chọn | any | - |\n| vertical | Nếu là true, Radio group sẽ hiển thị dọc. Khi tồn tại đồng thời với `orientation`, `orientation` được ưu tiên | boolean | false |\n| onChange | Hàm callback được gọi khi trạng thái thay đổi | function(e:Event) | - |\n\n### CheckboxOptionType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| label | Văn bản dùng để hiển thị làm tuỳ chọn Radio | `string` | - |\n| value | Giá trị gắn với tuỳ chọn Radio | `string` \\| `number` \\| `boolean` | - |\n| style | Style áp dụng cho tuỳ chọn Radio | `React.CSSProperties` | - |\n| className | className của tuỳ chọn Radio | `string` | - |\n| disabled | Chỉ định tuỳ chọn Radio có bị vô hiệu hoá hay không | `boolean` | `false` |\n| title | Thêm giá trị cho thuộc tính Title | `string` | - |\n| id | Thêm giá trị cho thuộc tính Id của Radio | `string` | - |\n| onChange | Được gọi khi giá trị của Radio Group thay đổi | `(e: CheckboxChangeEvent) => void;` | - |\n| required | Chỉ định tuỳ chọn Radio có bắt buộc hay không | `boolean` | `false` |\n\n## Phương thức\n\n### Radio\n\n| Tên | Mô tả |\n| --- | --- |\n| blur() | Bỏ focus |\n| focus() | Nhận focus |\n\n## Semantic DOM" : "## API\n\n### Radio/Radio.Button\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| checked | Specifies whether the radio is selected | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultChecked | Specifies the initial state: whether or not the radio is selected | boolean | false | × |\n| disabled | Disable radio | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| value | According to value for comparison, to determine whether the selected | any | - | × |\n\n### Radio.Group\n\nRadio group can wrap a group of `Radio`.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| block | Option to fit RadioGroup width to its parent width | boolean | false |\n| buttonStyle | The style type of radio button | `outline` \\| `solid` | `outline` |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| defaultValue | Default selected value | any | - |\n| disabled | Disable all radio buttons | boolean | false |\n| name | The `name` property of all `input[type=\"radio\"]` children. If not set, it will fallback to a randomly generated name | string | - |\n| options | Set children optional | string\\[] \\| number\\[] \\| Array&lt;[CheckboxOptionType](#checkboxoptiontype)> | - |\n| optionType | Set Radio optionType | `default` \\| `button` | `default` |\n| orientation | Orientation | `horizontal` \\| `vertical` | `horizontal` |\n| size | The size of radio button style | `large` \\| `medium` \\| `small` | - |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| value | Used for setting the currently selected value | any | - |\n| vertical | If true, the Radio group will be vertical. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | false |\n| onChange | The callback function that is triggered when the state changes | function(e:Event) | - |\n\n### CheckboxOptionType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| label | The text used to display as the Radio option | `string` | - |\n| value | The value associated with the Radio option | `string` \\| `number` \\| `boolean` | - |\n| style | The style to apply to the Radio option | `React.CSSProperties` | - |\n| className | className of the Radio option | `string` | - |\n| disabled | Specifies whether the Radio option is disabled | `boolean` | `false` |\n| title | Adds the Title attribute value | `string` | - |\n| id | Adds the Radio Id attribute value | `string` | - |\n| onChange | Triggered when the value of the Radio Group changes | `(e: CheckboxChangeEvent) => void;` | - |\n| required | Specifies whether the Radio option is required | `boolean` | `false` |\n\n## Methods\n\n### Radio\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Radio" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Radio",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để chọn một trạng thái duy nhất trong nhiều tuỳ chọn." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"children":"Radio"},
  argTypes: {"checked":{"description":"Specifies whether the radio is selected","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultChecked":{"description":"Specifies the initial state: whether or not the radio is selected","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"disabled":{"description":"Disable radio","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"value":{"description":"According to value for comparison, to determine whether the selected","table":{"type":{"summary":"any"}},"control":false}},
  render: (args) => <Radio {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Radio, 'Radio']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng đơn giản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** disabled */
export const Disabled: Story = {
  name: "disabled",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Radio không khả dụng." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Radio Group */
export const RadioGroup: Story = {
  name: "Radio Group",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Một nhóm component radio." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Vertical Radio.Group */
export const VerticalRadioGroup: Story = {
  name: "Vertical Radio.Group",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Radio.Group dọc, với nhiều radio hơn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Block Radio.Group */
export const BlockRadioGroup: Story = {
  name: "Block Radio.Group",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Thuộc tính `block` làm Radio.Group vừa khít với độ rộng của phần tử cha." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Radio.Group group - optional */
export const RadioGroupGroupOptional: Story = {
  name: "Radio.Group group - optional",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Render các radio bằng cách cấu hình `options`. Kiểu radio cũng có thể được đặt qua tham số `optionType`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** radio style */
export const RadioStyle: Story = {
  name: "radio style",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Kết hợp các radio theo kiểu nút." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Radio.Group with name */
export const RadioGroupWithName: Story = {
  name: "Radio.Group with name",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Truyền thuộc tính `name` cho tất cả `input[type=\"radio\"]` trong cùng một Radio.Group. Thường dùng để trình duyệt coi Radio.Group của bạn là một \"nhóm\" thực sự và giữ nguyên hành vi mặc định. Ví dụ, dùng phím mũi tên trái/phải trên bàn phím để đổi lựa chọn trong cùng một Radio.Group." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Có ba kích thước: large, medium và small. Có thể phối hợp với ô nhập liệu." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Solid radio button */
export const SolidRadioButton: Story = {
  name: "Solid radio button",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Kiểu nút radio đặc (solid)." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của radio bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
