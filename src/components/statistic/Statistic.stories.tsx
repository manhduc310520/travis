// Docs page and examples: statistic. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Statistic } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/unit"
import Demo1Source from "./demo/unit.tsx?raw"
import Demo2 from "./demo/animated"
import Demo2Source from "./demo/animated.tsx?raw"
import Demo3 from "./demo/card"
import Demo3Source from "./demo/card.tsx?raw"
import Demo4 from "./demo/timer"
import Demo4Source from "./demo/timer.tsx?raw"
import Demo5 from "./demo/style-class"
import Demo5Source from "./demo/style-class.tsx?raw"
import Demo6 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component Statistic. Hỗ trợ object hoặc function."},"decimalSeparator":{"description":"Dấu phân cách thập phân"},"formatter":{"description":"Tuỳ chỉnh logic hiển thị giá trị"},"groupSeparator":{"description":"Dấu phân cách nhóm"},"loading":{"description":"Trạng thái đang tải của Statistic"},"precision":{"description":"Độ chính xác của giá trị đầu vào"},"prefix":{"description":"Node đứng trước giá trị"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component Statistic. Hỗ trợ object hoặc function."},"suffix":{"description":"Node đứng sau giá trị"},"title":{"description":"Tiêu đề hiển thị"},"value":{"description":"Giá trị hiển thị"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Hiển thị số liệu thống kê." : "Display statistic number."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi muốn làm nổi bật một số dữ liệu.\n- Khi muốn hiển thị dữ liệu thống kê kèm mô tả.\n\n## Ví dụ" : "## When To Use\n\n- When want to highlight some data.\n- When want to display statistic data with description.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="statistic-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng đơn giản nhất." : "Simplest Usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="statistic-demo-unit" title="Unit" of={Unit} code={Demo1Source}>
        <DocMarkdown>{vi ? "Thêm đơn vị qua `prefix` và `suffix`." : "Add unit through `prefix` and `suffix`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="statistic-demo-animated" title="Animated number" of={AnimatedNumber} code={Demo2Source}>
        <DocMarkdown>{vi ? "Số có hiệu ứng động với [react-countup](https://www.npmjs.com/package/react-countup)." : "Animated number with [react-countup](https://www.npmjs.com/package/react-countup)."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>react-countup</code></p>
      </DemoBox>
      <DemoBox id="statistic-demo-card" title="In Card" of={InCard} code={Demo3Source}>
        <DocMarkdown>{vi ? "Hiển thị dữ liệu thống kê trong Card." : "Display statistic data in Card."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="statistic-demo-timer" title="Timer" of={Timer} code={Demo4Source}>
        <DocMarkdown>{vi ? "Component bộ đếm thời gian." : "Timer component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="statistic-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Statistic bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of the Statistic by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n#### Statistic\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component Statistic. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| decimalSeparator | Dấu phân cách thập phân | string | `.` | × |\n| formatter | Tuỳ chỉnh logic hiển thị giá trị | (value) => ReactNode | - | × |\n| groupSeparator | Dấu phân cách nhóm | string | `,` | × |\n| loading | Trạng thái đang tải của Statistic | boolean | false | × |\n| precision | Độ chính xác của giá trị đầu vào | number | - | × |\n| prefix | Node đứng trước giá trị | ReactNode | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component Statistic. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffix | Node đứng sau giá trị | ReactNode | - | × |\n| title | Tiêu đề hiển thị | ReactNode | - | × |\n| value | Giá trị hiển thị | string \\| number | - | × |\n\n#### Statistic.Timer\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| type | Hướng của bộ đếm: đếm ngược hoặc đếm xuôi | `countdown` \\| `countup` | - |\n| format | Định dạng theo [dayjs](https://day.js.org/) | string | `HH:mm:ss` |\n| prefix | Node đứng trước giá trị | ReactNode | - |\n| suffix | Node đứng sau giá trị | ReactNode | - |\n| title | Tiêu đề hiển thị | ReactNode | - |\n| value | Thời điểm đích với `countdown`, hoặc thời điểm bắt đầu với `countup` (timestamp tính bằng ms) | number | - |\n| valueStyle | Đặt style cho phần giá trị | CSSProperties | - |\n| onFinish | Kích hoạt khi hết giờ, chỉ được gọi khi type là `countdown` | () => void | - |\n| onChange | Kích hoạt khi thời gian thay đổi | (value: number) => void | - |\n\n## Semantic DOM\n\nStatistic hỗ trợ các node semantic DOM `root`, `header`, `title`, `content`, `value`, `prefix` và `suffix`." : "## API\n\n#### Statistic\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the Statistic component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| decimalSeparator | The decimal separator | string | `.` | × |\n| formatter | Customize value display logic | (value) => ReactNode | - | × |\n| groupSeparator | Group separator | string | `,` | × |\n| loading | Loading status of Statistic | boolean | false | × |\n| precision | The precision of input value | number | - | × |\n| prefix | The prefix node of value | ReactNode | - | × |\n| styles | Customize inline style for each semantic structure inside the Statistic component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffix | The suffix node of value | ReactNode | - | × |\n| title | Display title | ReactNode | - | × |\n| value | Display value | string \\| number | - | × |\n\n#### Statistic.Timer\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| type | Timer direction, count down or count up | `countdown` \\| `countup` | - |\n| format | Format as [dayjs](https://day.js.org/) | string | `HH:mm:ss` |\n| prefix | The prefix node of value | ReactNode | - |\n| suffix | The suffix node of value | ReactNode | - |\n| title | Display title | ReactNode | - |\n| value | Target time for `countdown`, or start time for `countup` (timestamp in ms) | number | - |\n| valueStyle | Set value section style | CSSProperties | - |\n| onFinish | Trigger when time's up, only called when type is `countdown` | () => void | - |\n| onChange | Trigger when time's changing | (value: number) => void | - |\n\n## Semantic DOM\n\nStatistic supports `root`, `header`, `title`, `content`, `value`, `prefix`, and `suffix` semantic DOM nodes."}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo6 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Statistic" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Statistic",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Hiển thị số liệu thống kê." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"title":"Active Users","value":112893},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the Statistic component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"decimalSeparator":{"description":"The decimal separator","table":{"type":{"summary":"string"},"defaultValue":{"summary":"."}},"control":{"type":"text"}},"formatter":{"description":"Customize value display logic","table":{"type":{"summary":"(value) => ReactNode"}},"control":false},"groupSeparator":{"description":"Group separator","table":{"type":{"summary":"string"},"defaultValue":{"summary":","}},"control":{"type":"text"}},"loading":{"description":"Loading status of Statistic","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"precision":{"description":"The precision of input value","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"prefix":{"description":"The prefix node of value","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the Statistic component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false},"suffix":{"description":"The suffix node of value","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"title":{"description":"Display title","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"value":{"description":"Display value","table":{"type":{"summary":"string | number"}},"control":false}},
  render: (args) => <Statistic {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Statistic, 'Statistic']]).get(el.type) ?? 'Component'),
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

/** Unit */
export const Unit: Story = {
  name: "Unit",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Thêm đơn vị qua `prefix` và `suffix`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Animated number */
export const AnimatedNumber: Story = {
  name: "Animated number",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Số có hiệu ứng động với [react-countup](https://www.npmjs.com/package/react-countup)." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** In Card */
export const InCard: Story = {
  name: "In Card",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị dữ liệu thống kê trong Card." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Timer */
export const Timer: Story = {
  name: "Timer",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Component bộ đếm thời gian." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Statistic bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}
