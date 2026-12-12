// Docs page and examples: mentions. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/variant"
import Demo2Source from "./demo/variant.tsx?raw"
import Demo3 from "./demo/async"
import Demo3Source from "./demo/async.tsx?raw"
import Demo4 from "./demo/form"
import Demo4Source from "./demo/form.tsx?raw"
import Demo5 from "./demo/prefix"
import Demo5Source from "./demo/prefix.tsx?raw"
import Demo6 from "./demo/readonly"
import Demo6Source from "./demo/readonly.tsx?raw"
import Demo7 from "./demo/placement"
import Demo7Source from "./demo/placement.tsx?raw"
import Demo8 from "./demo/popupRender"
import Demo8Source from "./demo/popupRender.tsx?raw"
import Demo9 from "./demo/allowClear"
import Demo9Source from "./demo/allowClear.tsx?raw"
import Demo10 from "./demo/autoSize"
import Demo10Source from "./demo/autoSize.tsx?raw"
import Demo11 from "./demo/status"
import Demo11Source from "./demo/status.tsx?raw"
import Demo12 from "./demo/style-class"
import Demo12Source from "./demo/style-class.tsx?raw"
import Demo13 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để nhắc đến (mention) ai đó hoặc điều gì đó trong một ô nhập liệu." : "Used to mention someone or something in an input."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi bạn cần nhắc đến ai đó hoặc điều gì đó.\n\n## Ví dụ" : "## When To Use\n\nWhen you need to mention someone or something.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="mentions-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản." : "Basic usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-size" title="Size" of={Size} code={Demo1Source}>
        <DocMarkdown>{vi ? "Cấu hình kích thước qua thuộc tính `size`." : "Configure size via `size` property."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-variant" title="Variants" of={Variants} code={Demo2Source}>
        <DocMarkdown>{vi ? "Các biến thể của Mentions, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." : "Variants of Mentions, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-async" title="Asynchronous loading" of={AsynchronousLoading} code={Demo3Source}>
        <DocMarkdown>{vi ? "Bất đồng bộ." : "async."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>lodash</code></p>
      </DemoBox>
      <DemoBox id="mentions-demo-form" title="With Form" of={WithForm} code={Demo4Source}>
        <DocMarkdown>{vi ? "Chế độ controlled, ví dụ khi dùng cùng `Form`." : "Controlled mode, for example, to work with `Form`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-prefix" title="Customize Trigger Token" of={CustomizeTriggerToken} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh Trigger Token bằng prop `prefix`. Mặc định là `@`, cũng hỗ trợ `Array<string>`." : "Customize Trigger Token by `prefix` props. Default to `@`, `Array<string>` also supported."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-readonly" title="disabled or readOnly" of={DisabledOrReadOnly} code={Demo6Source}>
        <DocMarkdown>{vi ? "Cấu hình `disabled` và `readOnly`." : "Configure `disabled` and `readOnly`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-placement" title="Placement" of={Placement} code={Demo7Source}>
        <DocMarkdown>{vi ? "Thay đổi vị trí hiển thị của danh sách gợi ý." : "Change the suggestions placement."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-popuprender" title="Customize Popup" of={CustomizePopup} code={Demo8Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh việc render menu dropdown qua `popupRender`." : "Customize the dropdown menu rendering via `popupRender`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-allowclear" title="With clear icon" of={WithClearIcon} code={Demo9Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh nút xoá." : "Customize clear button."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-autosize" title="autoSize" of={AutoSize} code={Demo10Source}>
        <DocMarkdown>{vi ? "Chiều cao tự động điều chỉnh (autoSize)." : "Height autoSize."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-status" title="Status" of={Status} code={Demo11Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho Mentions bằng `status`, có thể là `error` hoặc `warning`." : "Add status to Mentions with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="mentions-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo12Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Mentions bằng cách truyền object/hàm qua `classNames` và `styles`. Ví dụ, cho phép textarea thay đổi kích thước." : "You can customize the [semantic dom](#semantic-dom) style of Mentions by passing objects/functions through `classNames` and `styles`. For example, set the textarea to be resizable."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Mention\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Có hiển thị icon xoá để xoá nội dung mention hay không | boolean \\| { clearIcon?: ReactNode, disabled?: boolean } | false | ✓ |\n| autoSize | Tính năng tự động điều chỉnh chiều cao của textarea, có thể đặt là true \\| false hoặc một object { minRows: 2, maxRows: 6 } | boolean \\| object | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Giá trị mặc định | string | - | × |\n| filterOption | Tuỳ chỉnh logic lọc tuỳ chọn | false \\| (input: string, option: OptionProps) => boolean | - | × |\n| getPopupContainer | Đặt HTML node để gắn danh sách gợi ý vào | () => HTMLElement | - | × |\n| notFoundContent | Đặt nội dung của mentions khi không có kết quả khớp | ReactNode | `No data` | × |\n| placement | Đặt vị trí của popup | `top` \\| `bottom` | `bottom` | × |\n| popupRender | Tuỳ chỉnh việc render menu dropdown | (menu: React.ReactElement) => ReactNode | - | × |\n| prefix | Đặt từ khoá tiền tố kích hoạt | string \\| string\\[] | `@` | × |\n| split | Đặt chuỗi phân tách trước và sau mention đã chọn | string | ` ` | × |\n| size | Kích thước của ô nhập | `large` \\| `medium` \\| `small` | - | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' \\| 'success' \\| 'validating' | - | × |\n| validateSearch | Tuỳ chỉnh logic tìm kiếm khi kích hoạt | (text: string, props: MentionsProps) => void | - | × |\n| value | Đặt giá trị của mentions | string | - | × |\n| variant | Biến thể của Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onBlur | Được gọi khi mentions mất focus | () => void | - | × |\n| onChange | Được gọi khi giá trị thay đổi | (text: string) => void | - | × |\n| onClear | Hàm callback khi nhấn nút xoá | () => void | - | × |\n| onFocus | Được gọi khi mentions nhận focus | () => void | - | × |\n| onResize | Hàm callback được gọi khi textarea thay đổi kích thước | function({ width, height }) | - | × |\n| onSearch | Được gọi khi khớp tiền tố | (text: string, prefix: string) => void | - | × |\n| onSelect | Được gọi khi người dùng chọn một tuỳ chọn | (option: OptionProps, prefix: string) => void | - | × |\n| onPopupScroll | Được gọi khi cuộn danh sách mentions | (e: Event) => void | - | × |\n| options | Cấu hình các tuỳ chọn | [Options](#option) | \\[] | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Phương thức của Mention\n\n| Tên | Mô tả |\n| --- | --- |\n| blur() | Bỏ focus |\n| focus() | Nhận focus |\n\n### Option\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| value | Giá trị được chèn vào khi chọn | string | - |\n| label | Tiêu đề của tuỳ chọn | React.ReactNode | - |\n| key | Giá trị key của tuỳ chọn | string | - |\n| disabled | Tuỳ chọn | boolean | - |\n| className | className | string | - |\n| style | Style của tuỳ chọn | React.CSSProperties | - |\n\n## Semantic DOM" : "## API\n\n### Mention\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Whether to show a clear icon to remove mentions content | boolean \\| { clearIcon?: ReactNode, disabled?: boolean } | false | ✓ |\n| autoSize | Textarea height autosize feature, can be set to true \\| false or an object { minRows: 2, maxRows: 6 } | boolean \\| object | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Default value | string | - | × |\n| filterOption | Customize filter option logic | false \\| (input: string, option: OptionProps) => boolean | - | × |\n| getPopupContainer | Set the mount HTML node for suggestions | () => HTMLElement | - | × |\n| notFoundContent | Set mentions content when not match | ReactNode | `No data` | × |\n| placement | Set popup placement | `top` \\| `bottom` | `bottom` | × |\n| popupRender | Customize the dropdown menu rendering | (menu: React.ReactElement) => ReactNode | - | × |\n| prefix | Set trigger prefix keyword | string \\| string\\[] | `@` | × |\n| split | Set split string before and after selected mention | string | ` ` | × |\n| size | The size of the input box | `large` \\| `medium` \\| `small` | - | × |\n| status | Set validation status | 'error' \\| 'warning' \\| 'success' \\| 'validating' | - | × |\n| validateSearch | Customize trigger search logic | (text: string, props: MentionsProps) => void | - | × |\n| value | Set value of mentions | string | - | × |\n| variant | Variants of Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onBlur | Trigger when mentions lose focus | () => void | - | × |\n| onChange | Trigger when value changed | (text: string) => void | - | × |\n| onClear | Callback when click the clear button | () => void | - | × |\n| onFocus | Trigger when mentions get focus | () => void | - | × |\n| onResize | The callback function that is triggered when textarea resize | function({ width, height }) | - | × |\n| onSearch | Trigger when prefix hit | (text: string, prefix: string) => void | - | × |\n| onSelect | Trigger when user select the option | (option: OptionProps, prefix: string) => void | - | × |\n| onPopupScroll | Trigger when mentions scroll | (e: Event) => void | - | × |\n| options | Option Configuration | [Options](#option) | \\[] | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Mention methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n### Option\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| value | Value inserted when selected | string | - |\n| label | Title of the option | React.ReactNode | - |\n| key | The key value of the option | string | - |\n| disabled | Optional | boolean | - |\n| className | className | string | - |\n| style | The style of the option | React.CSSProperties | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Mentions" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Mentions",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để nhắc đến (mention) ai đó hoặc điều gì đó trong một ô nhập liệu." } },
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
      description: { story: "Cách dùng cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Size */
export const Size: Story = {
  name: "Size",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình kích thước qua thuộc tính `size`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Variants */
export const Variants: Story = {
  name: "Variants",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Các biến thể của Mentions, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Asynchronous loading */
export const AsynchronousLoading: Story = {
  name: "Asynchronous loading",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Bất đồng bộ." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** With Form */
export const WithForm: Story = {
  name: "With Form",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Chế độ controlled, ví dụ khi dùng cùng `Form`." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Customize Trigger Token */
export const CustomizeTriggerToken: Story = {
  name: "Customize Trigger Token",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh Trigger Token bằng prop `prefix`. Mặc định là `@`, cũng hỗ trợ `Array<string>`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** disabled or readOnly */
export const DisabledOrReadOnly: Story = {
  name: "disabled or readOnly",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Cấu hình `disabled` và `readOnly`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Thay đổi vị trí hiển thị của danh sách gợi ý." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Customize Popup */
export const CustomizePopup: Story = {
  name: "Customize Popup",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh việc render menu dropdown qua `popupRender`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** With clear icon */
export const WithClearIcon: Story = {
  name: "With clear icon",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh nút xoá." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** autoSize */
export const AutoSize: Story = {
  name: "autoSize",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Chiều cao tự động điều chỉnh (autoSize)." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho Mentions bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Mentions bằng cách truyền object/hàm qua `classNames` và `styles`. Ví dụ, cho phép textarea thay đổi kích thước." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
