// Docs page and examples: checkbox. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Checkbox } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/disabled"
import Demo1Source from "./demo/disabled.tsx?raw"
import Demo2 from "./demo/controller"
import Demo2Source from "./demo/controller.tsx?raw"
import Demo3 from "./demo/group"
import Demo3Source from "./demo/group.tsx?raw"
import Demo4 from "./demo/check-all"
import Demo4Source from "./demo/check-all.tsx?raw"
import Demo5 from "./demo/layout"
import Demo5Source from "./demo/layout.tsx?raw"
import Demo6 from "./demo/style-class"
import Demo6Source from "./demo/style-class.tsx?raw"
import Demo7 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"checked":{"description":"Chỉ định checkbox có được chọn hay không"},"classNames":{"description":"Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"defaultChecked":{"description":"Chỉ định trạng thái ban đầu: checkbox có được chọn hay không"},"disabled":{"description":"Có vô hiệu hoá checkbox hay không"},"indeterminate":{"description":"Trạng thái chọn không xác định (indeterminate) của checkbox"},"onChange":{"description":"Hàm callback được kích hoạt khi trạng thái thay đổi"},"onBlur":{"description":"Được gọi khi rời khỏi component"},"onFocus":{"description":"Được gọi khi vào component"},"styles":{"description":"Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Thu thập các lựa chọn của người dùng." : "Collect user's choices."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Dùng để chọn nhiều giá trị từ một số tuỳ chọn.\n- Nếu chỉ dùng một checkbox, nó tương tự việc dùng Switch để chuyển đổi giữa hai trạng thái. Điểm khác biệt là Switch sẽ kích hoạt thay đổi trạng thái ngay lập tức, còn Checkbox chỉ đánh dấu trạng thái đã thay đổi và cần được gửi đi.\n\n## Ví dụ" : "## When To Use\n\n- Used for selecting multiple values from several options.\n- If you use only one checkbox, it is the same as using Switch to toggle between two states. The difference is that Switch will trigger the state change directly, but Checkbox just marks the state as changed and this needs to be submitted.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="checkbox-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản của checkbox." : "Basic usage of checkbox."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="checkbox-demo-disabled" title="Disabled" of={Disabled} code={Demo1Source}>
        <DocMarkdown>{vi ? "Checkbox bị vô hiệu hoá." : "Disabled checkbox."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="checkbox-demo-controller" title="Controlled Checkbox" of={ControlledCheckbox} code={Demo2Source}>
        <DocMarkdown>{vi ? "Giao tiếp với các component khác." : "Communicated with other components."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="checkbox-demo-group" title="Checkbox Group" of={CheckboxGroup} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tạo một nhóm checkbox từ một mảng." : "Generate a group of checkboxes from an array."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="checkbox-demo-check-all" title="Check all" of={CheckAll} code={Demo4Source}>
        <DocMarkdown>{vi ? "Thuộc tính `indeterminate` giúp bạn tạo hiệu ứng 'chọn tất cả'." : "The `indeterminate` property can help you to achieve a 'check all' effect."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="checkbox-demo-layout" title="Use with Grid" of={UseWithGrid} code={Demo5Source}>
        <DocMarkdown>{vi ? "Ta có thể dùng Checkbox và Grid trong Checkbox.Group để tạo bố cục phức tạp." : "We can use Checkbox and Grid in Checkbox.Group, to implement complex layout."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="checkbox-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Checkbox bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Checkbox by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>clsx</code></p>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n#### Checkbox\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| checked | Chỉ định checkbox có được chọn hay không | boolean | false | × |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultChecked | Chỉ định trạng thái ban đầu: checkbox có được chọn hay không | boolean | false | × |\n| disabled | Có vô hiệu hoá checkbox hay không | boolean | false | × |\n| indeterminate | Trạng thái chọn không xác định (indeterminate) của checkbox | boolean | false | × |\n| onChange | Hàm callback được kích hoạt khi trạng thái thay đổi | (e: CheckboxChangeEvent) => void | - | × |\n| onBlur | Được gọi khi rời khỏi component | function() | - | × |\n| onFocus | Được gọi khi vào component | function() | - | × |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n#### Checkbox.Group\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultValue | Giá trị được chọn mặc định | (string \\| number)\\[] | \\[] |\n| disabled | Có vô hiệu hoá tất cả checkbox hay không | boolean | false |\n| name | Thuộc tính `name` của tất cả các phần tử con `input[type=\"checkbox\"]` | string | - |\n| options | Chỉ định các tuỳ chọn | string\\[] \\| number\\[] \\| Option\\[] | \\[] |\n| value | Dùng để đặt giá trị đang được chọn | (string \\| number \\| boolean)\\[] | \\[] |\n| title | tiêu đề của tuỳ chọn | `string` | - |\n| className | className của tuỳ chọn | `string` | - |\n| style | style của tuỳ chọn | `React.CSSProperties` | - |\n| onChange | Hàm callback được kích hoạt khi trạng thái thay đổi | (checkedValue: T[]) => void | - |\n\n##### Option\n\n" : "## API\n\n#### Checkbox\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| checked | Specifies whether the checkbox is selected | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultChecked | Specifies the initial state: whether or not the checkbox is selected | boolean | false | × |\n| disabled | If disable checkbox | boolean | false | × |\n| indeterminate | The indeterminate checked state of checkbox | boolean | false | × |\n| onChange | The callback function that is triggered when the state changes | (e: CheckboxChangeEvent) => void | - | × |\n| onBlur | Called when leaving the component | function() | - | × |\n| onFocus | Called when entering the component | function() | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n#### Checkbox.Group\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultValue | Default selected value | (string \\| number)\\[] | \\[] |\n| disabled | If disable all checkboxes | boolean | false |\n| name | The `name` property of all `input[type=\"checkbox\"]` children | string | - |\n| options | Specifies options | string\\[] \\| number\\[] \\| Option\\[] | \\[] |\n| value | Used for setting the currently selected value | (string \\| number \\| boolean)\\[] | \\[] |\n| title | title of the option | `string` | - |\n| className | className of the option | `string` | - |\n| style | styles of the option | `React.CSSProperties` | - |\n| onChange | The callback function that is triggered when the state changes | (checkedValue: T[]) => void | - |\n\n##### Option\n\n", "```typescript\ninterface Option {\n  label: string;\n  value: string;\n  disabled?: boolean;\n}\n```", vi ? "\n\n### Phương thức\n\n#### Checkbox\n\n| Tên | Mô tả |\n| ------------- | ------------------------------------ |\n| blur() | Bỏ focus |\n| focus() | Đặt focus |\n| nativeElement | Trả về DOM node của Checkbox |\n\n## Semantic DOM" : "\n\n### Methods\n\n#### Checkbox\n\n| Name | Description |\n| ------------- | ------------------------------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n| nativeElement | Returns the DOM node of the Checkbox |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo7 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Checkbox" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Vì sao không hoạt động trong Form.Item?\n\nForm.Item mặc định gán giá trị vào thuộc tính `value`, nhưng thuộc tính giá trị của Checkbox là `checked`. Bạn có thể dùng `valuePropName` để đổi thuộc tính được gán.\n\n" : "## FAQ\n\n### Why not work in Form.Item?\n\nForm.Item default bind value to `value` property, but Checkbox value property is `checked`. You can use `valuePropName` to change bind property.\n\n", "```tsx | pure\n<Form.Item name=\"fieldA\" valuePropName=\"checked\">\n  <Checkbox />\n</Form.Item>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Checkbox",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Thu thập các lựa chọn của người dùng." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"children":"Checkbox"},
  argTypes: {"checked":{"description":"Specifies whether the checkbox is selected","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultChecked":{"description":"Specifies the initial state: whether or not the checkbox is selected","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"disabled":{"description":"If disable checkbox","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"indeterminate":{"description":"The indeterminate checked state of checkbox","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"onChange":{"description":"The callback function that is triggered when the state changes","table":{"type":{"summary":"(e: CheckboxChangeEvent) => void"}},"action":"onChange"},"onBlur":{"description":"Called when leaving the component","table":{"type":{"summary":"function()"}},"action":"onBlur"},"onFocus":{"description":"Called when entering the component","table":{"type":{"summary":"function()"}},"action":"onFocus"},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <Checkbox {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Checkbox, 'Checkbox']]).get(el.type) ?? 'Component'),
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
      description: { story: "Cách dùng cơ bản của checkbox." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Checkbox bị vô hiệu hoá." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Controlled Checkbox */
export const ControlledCheckbox: Story = {
  name: "Controlled Checkbox",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Giao tiếp với các component khác." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Checkbox Group */
export const CheckboxGroup: Story = {
  name: "Checkbox Group",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tạo một nhóm checkbox từ một mảng." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Check all */
export const CheckAll: Story = {
  name: "Check all",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Thuộc tính `indeterminate` giúp bạn tạo hiệu ứng 'chọn tất cả'." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Use with Grid */
export const UseWithGrid: Story = {
  name: "Use with Grid",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Ta có thể dùng Checkbox và Grid trong Checkbox.Group để tạo bố cục phức tạp." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Checkbox bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}
