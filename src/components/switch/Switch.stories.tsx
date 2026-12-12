// Docs page and examples: switch. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import { Switch } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/disabled"
import Demo1Source from "./demo/disabled.tsx?raw"
import Demo2 from "./demo/text"
import Demo2Source from "./demo/text.tsx?raw"
import Demo3 from "./demo/size"
import Demo3Source from "./demo/size.tsx?raw"
import Demo4 from "./demo/loading"
import Demo4Source from "./demo/loading.tsx?raw"
import Demo5 from "./demo/style-class"
import Demo5Source from "./demo/style-class.tsx?raw"
import Demo6 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"checked":{"description":"Xác định Switch có được chọn hay không"},"checkedChildren":{"description":"Nội dung hiển thị khi ở trạng thái được chọn"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"defaultChecked":{"description":"Có đặt trạng thái ban đầu hay không"},"defaultValue":{"description":"Bí danh của `defaultChecked`"},"disabled":{"description":"Vô hiệu hoá switch"},"loading":{"description":"Trạng thái đang tải của switch"},"size":{"description":"Kích thước của Switch, các lựa chọn: `medium` `small`"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"unCheckedChildren":{"description":"Nội dung hiển thị khi ở trạng thái không được chọn"},"value":{"description":"Bí danh của `checked`"},"onChange":{"description":"Kích hoạt khi trạng thái được chọn thay đổi"},"onClick":{"description":"Kích hoạt khi được click"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để chuyển đổi giữa hai trạng thái." : "Used to toggle between two states."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần biểu diễn việc chuyển đổi giữa hai trạng thái hoặc trạng thái bật/tắt.\n- Điểm khác nhau giữa `Switch` và `Checkbox`: `Switch` kích hoạt thay đổi trạng thái ngay khi bạn bật/tắt, còn `Checkbox` thường dùng để đánh dấu trạng thái và cần đi kèm thao tác submit.\n\n## Ví dụ" : "## When To Use\n\n- If you need to represent the switching between two states or on-off state.\n- The difference between `Switch` and `Checkbox` is that `Switch` will trigger a state change directly when you toggle it, while `Checkbox` is generally used for state marking, which should work in conjunction with submit operation.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="switch-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất." : "The most basic usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="switch-demo-disabled" title="Disabled" of={Disabled} code={Demo1Source}>
        <DocMarkdown>{vi ? "Trạng thái vô hiệu hoá của `Switch`." : "Disabled state of `Switch`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="switch-demo-text" title="Text & icon" of={TextIcon} code={Demo2Source}>
        <DocMarkdown>{vi ? "Kèm văn bản và icon." : "With text and icon."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="switch-demo-size" title="Two sizes" of={TwoSizes} code={Demo3Source}>
        <DocMarkdown>{vi ? "`size=\"small\"` là switch cỡ nhỏ." : "`size=\"small\"` represents a small sized switch."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="switch-demo-loading" title="Loading" of={Loading} code={Demo4Source}>
        <DocMarkdown>{vi ? "Đánh dấu trạng thái đang chờ của switch." : "Mark a pending state of switch."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="switch-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Switch bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Switch by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| checked | Xác định Switch có được chọn hay không | boolean | false | × |\n| checkedChildren | Nội dung hiển thị khi ở trạng thái được chọn | ReactNode | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultChecked | Có đặt trạng thái ban đầu hay không | boolean | false | × |\n| defaultValue | Bí danh của `defaultChecked` | boolean | - | × |\n| disabled | Vô hiệu hoá switch | boolean | false | × |\n| loading | Trạng thái đang tải của switch | boolean | false | × |\n| size | Kích thước của Switch, các lựa chọn: `medium` `small` | `'medium'` \\| `'small'` | `medium` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| unCheckedChildren | Nội dung hiển thị khi ở trạng thái không được chọn | ReactNode | - | × |\n| value | Bí danh của `checked` | boolean | - | × |\n| onChange | Kích hoạt khi trạng thái được chọn thay đổi | function(checked: boolean, event: Event) | - | × |\n| onClick | Kích hoạt khi được click | function(checked: boolean, event: Event) | - | × |\n\n## Phương thức\n\n| Tên | Mô tả |\n| ------- | ------------ |\n| blur() | Bỏ focus |\n| focus() | Đặt focus |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| checked | Determine whether the Switch is checked | boolean | false | × |\n| checkedChildren | The content to be shown when the state is checked | ReactNode | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultChecked | Whether to set the initial state | boolean | false | × |\n| defaultValue | Alias for `defaultChecked` | boolean | - | × |\n| disabled | Disable switch | boolean | false | × |\n| loading | Loading state of switch | boolean | false | × |\n| size | The size of the Switch, options: `medium` `small` | `'medium'` \\| `'small'` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| unCheckedChildren | The content to be shown when the state is unchecked | ReactNode | - | × |\n| value | Alias for `checked` | boolean | - | × |\n| onChange | Trigger when the checked state is changing | function(checked: boolean, event: Event) | - | × |\n| onClick | Trigger when clicked | function(checked: boolean, event: Event) | - | × |\n\n## Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo6 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Switch" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Tại sao không hoạt động trong Form.Item?\n\nForm.Item mặc định gán giá trị vào thuộc tính `value`, nhưng thuộc tính giá trị của Switch là `checked`. Bạn có thể dùng `valuePropName` để đổi thuộc tính được gán.\n\n" : "## FAQ\n\n### Why not work in Form.Item?\n\nForm.Item default bind value to `value` property, but Switch value property is `checked`. You can use `valuePropName` to change bind property.\n\n", "```tsx | pure\n<Form.Item name=\"fieldA\" valuePropName=\"checked\">\n  <Switch />\n</Form.Item>\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Switch",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để chuyển đổi giữa hai trạng thái." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"defaultChecked":true,"aria-label":"Switch", onChange: fn()},
  argTypes: {"checked":{"description":"Determine whether the Switch is checked","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"checkedChildren":{"description":"The content to be shown when the state is checked","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultChecked":{"description":"Whether to set the initial state","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"defaultValue":{"description":"Alias for `defaultChecked`","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"disabled":{"description":"Disable switch","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"loading":{"description":"Loading state of switch","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"size":{"description":"The size of the Switch, options: `medium` `small`","table":{"type":{"summary":"'medium' | 'small'"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"unCheckedChildren":{"description":"The content to be shown when the state is unchecked","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"value":{"description":"Alias for `checked`","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"onChange":{"description":"Trigger when the checked state is changing","table":{"type":{"summary":"function(checked: boolean, event: Event)"}},"action":"onChange"},"onClick":{"description":"Trigger when clicked","table":{"type":{"summary":"function(checked: boolean, event: Event)"}},"action":"onClick"}},
  render: (args) => <Switch {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Switch, 'Switch']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
  play: async ({ args, canvas, canvasElement, userEvent, step }) => {
    const sw = canvas.getByRole('switch')
    await expect(sw).toBeChecked()
    await step('Clicking turns it off', async () => {
      await userEvent.click(sw)
      await expect(sw).not.toBeChecked()
      await expect(args.onChange).toHaveBeenCalled()
    })
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng cơ bản nhất." },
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
      description: { story: "Trạng thái vô hiệu hoá của `Switch`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Text & icon */
export const TextIcon: Story = {
  name: "Text & icon",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Kèm văn bản và icon." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Two sizes */
export const TwoSizes: Story = {
  name: "Two sizes",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "`size=\"small\"` là switch cỡ nhỏ." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Loading */
export const Loading: Story = {
  name: "Loading",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Đánh dấu trạng thái đang chờ của switch." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Switch bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}
