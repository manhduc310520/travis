// Docs page and examples: timeline. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Timeline } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/variant"
import Demo1Source from "./demo/variant.tsx?raw"
import Demo2 from "./demo/pending"
import Demo2Source from "./demo/pending.tsx?raw"
import Demo3 from "./demo/alternate"
import Demo3Source from "./demo/alternate.tsx?raw"
import Demo4 from "./demo/horizontal"
import Demo4Source from "./demo/horizontal.tsx?raw"
import Demo5 from "./demo/custom"
import Demo5Source from "./demo/custom.tsx?raw"
import Demo6 from "./demo/end"
import Demo6Source from "./demo/end.tsx?raw"
import Demo7 from "./demo/title"
import Demo7Source from "./demo/title.tsx?raw"
import Demo8 from "./demo/title-span"
import Demo8Source from "./demo/title-span.tsx?raw"
import Demo9 from "./demo/semantic"
import Demo9Source from "./demo/semantic.tsx?raw"
import Demo10 from "./demo/style-class"
import Demo10Source from "./demo/style-class.tsx?raw"
import Demo11 from "./demo/_semantic"
import Demo12 from "./demo/_semantic_items"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"items":{"description":"Các node của timeline"},"mode":{"description":"Truyền `alternate` để timeline phân bố các node sang trái và phải"},"orientation":{"description":"Đặt hướng của timeline"},"reverse":{"description":"Có đảo ngược thứ tự các node hay không"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"titleSpan":{"description":"Đặt độ rộng vùng tiêu đề. Đó là khoảng cách đến tâm của dot"},"variant":{"description":"Cấu hình variant của style"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Timeline hiển thị theo chiều dọc." : "Vertical display timeline."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần sắp xếp một chuỗi thông tin theo thời gian (tăng dần hoặc giảm dần).\n- Khi cần một timeline để tạo liên kết trực quan.\n\n## Ví dụ" : "## When To Use\n\n- When a series of information needs to be ordered by time (ascending or descending).\n- When you need a timeline to make a visual connection.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="timeline-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Timeline cơ bản." : "Basic timeline."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-variant" title="Variant" of={Variant} code={Demo1Source}>
        <DocMarkdown>{vi ? "Dùng `variant` để đặt kiểu của timeline." : "Use the `variant` to set the style of the timeline."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-pending" title="Loading and Reversing" of={LoadingAndReversing} code={Demo2Source}>
        <DocMarkdown>{vi ? "Node hỗ trợ `loading` để biểu thị đang tải, và thuộc tính `reverse` để điều khiển thứ tự các node." : "Node supports `loading` to indicate loading, and `reverse` property to control the order of nodes."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-alternate" title="Alternate" of={Alternate} code={Demo3Source}>
        <DocMarkdown>{vi ? "Timeline xen kẽ." : "Alternate timeline."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-horizontal" title="Horizontal" of={Horizontal} code={Demo4Source}>
        <DocMarkdown>{vi ? "Bố cục ngang." : "Horizontal layout."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-custom" title="Custom" of={Custom} code={Demo5Source}>
        <DocMarkdown>{vi ? "Đặt node là một icon hoặc phần tử tuỳ chỉnh khác." : "Set a node as an icon or other custom element."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-end" title="End alternate" of={EndAlternate} code={Demo6Source}>
        <DocMarkdown>{vi ? "Timeline xen kẽ về phía cuối." : "End alternate timeline."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-title" title="Title" of={Title} code={Demo7Source}>
        <DocMarkdown>{vi ? "Dùng `title` để hiển thị riêng phần thời gian." : "Use `title` show time alone."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-title-span" title="Title Offset" of={TitleOffset} code={Demo8Source}>
        <DocMarkdown>{vi ? "Dùng `titleSpan` để đặt độ rộng vùng tiêu đề." : "Use `titleSpan` to set the title span space."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-semantic" title="Semantic Sample" of={SemanticSample} code={Demo9Source}>
        <DocMarkdown>{vi ? "Đạt được style tuỳ chỉnh phong phú hơn nhờ cấu trúc semantic." : "Achieve richer custom styles by using semantic structure."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="timeline-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo10Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Timeline bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Timeline by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Timeline\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| items | Các node của timeline | [Items](#items)[] | - | × |\n| mode | Truyền `alternate` để timeline phân bố các node sang trái và phải | `start` \\| `alternate` \\| `end` | `start` | × |\n| orientation | Đặt hướng của timeline | `vertical` \\| `horizontal` | `vertical` | × |\n| reverse | Có đảo ngược thứ tự các node hay không | boolean | false | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| titleSpan | Đặt độ rộng vùng tiêu đề. Đó là khoảng cách đến tâm của dot | number \\| string | 12 | × |\n| variant | Cấu hình variant của style | `filled` \\| `outlined` | `outlined` | × |\n\n### Items\n\nNode của timeline.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| color | Đặt màu của hình tròn là `blue`, `red`, `green`, `gray` hoặc màu tuỳ chỉnh khác | string | `blue` |\n| content | Đặt nội dung | ReactNode | - |\n| icon | Tuỳ chỉnh icon của node | ReactNode | - |\n| loading | Đặt trạng thái đang tải | boolean | false |\n| placement | Tuỳ chỉnh vị trí của node | `start` \\| `end` | - |\n| title | Đặt tiêu đề | ReactNode | - |\n\n## Semantic DOM\n\n### Timeline" : "## API\n\n### Timeline\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| items | Each node of timeline | [Items](#items)[] | - | × |\n| mode | By sending `alternate` the timeline will distribute the nodes to the left and right | `start` \\| `alternate` \\| `end` | `start` | × |\n| orientation | Set the direction of the timeline | `vertical` \\| `horizontal` | `vertical` | × |\n| reverse | Whether reverse nodes or not | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| titleSpan | Set the title span space. It is the distance to the center of the dot | number \\| string | 12 | × |\n| variant | Config style variant | `filled` \\| `outlined` | `outlined` | × |\n\n### Items\n\nNode of timeline.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| color | Set the circle's color to `blue`, `red`, `green`, `gray` or other custom colors | string | `blue` |\n| content | Set the content | ReactNode | - |\n| icon | Customize node icon | ReactNode | - |\n| loading | Set loading state | boolean | false |\n| placement | Customize node placement | `start` \\| `end` | - |\n| title | Set the title | ReactNode | - |\n\n## Semantic DOM\n\n### Timeline"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{vi ? "### Các mục của Timeline" : "### Timeline Items"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo12 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Timeline" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Timeline",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Timeline hiển thị theo chiều dọc." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"items":[{"children":"Order received"},{"children":"Cooking"},{"children":"Served"}]},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"items":{"description":"Each node of timeline","table":{"type":{"summary":"Items[]"}},"control":{"type":"object"}},"mode":{"description":"By sending `alternate` the timeline will distribute the nodes to the left and right","table":{"type":{"summary":"start | alternate | end"},"defaultValue":{"summary":"start"}},"control":{"type":"select"},"options":["start","alternate","end"]},"orientation":{"description":"Set the direction of the timeline","table":{"type":{"summary":"vertical | horizontal"},"defaultValue":{"summary":"vertical"}},"control":{"type":"select"},"options":["vertical","horizontal"]},"reverse":{"description":"Whether reverse nodes or not","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"titleSpan":{"description":"Set the title span space. It is the distance to the center of the dot","table":{"type":{"summary":"number | string"},"defaultValue":{"summary":"12"}},"control":false},"variant":{"description":"Config style variant","table":{"type":{"summary":"filled | outlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["filled","outlined"]}},
  render: (args) => <Timeline {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Timeline, 'Timeline']]).get(el.type) ?? 'Component'),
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
      description: { story: "Timeline cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Variant */
export const Variant: Story = {
  name: "Variant",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Dùng `variant` để đặt kiểu của timeline." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Loading and Reversing */
export const LoadingAndReversing: Story = {
  name: "Loading and Reversing",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Node hỗ trợ `loading` để biểu thị đang tải, và thuộc tính `reverse` để điều khiển thứ tự các node." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Alternate */
export const Alternate: Story = {
  name: "Alternate",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Timeline xen kẽ." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Horizontal */
export const Horizontal: Story = {
  name: "Horizontal",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Bố cục ngang." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom */
export const Custom: Story = {
  name: "Custom",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Đặt node là một icon hoặc phần tử tuỳ chỉnh khác." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** End alternate */
export const EndAlternate: Story = {
  name: "End alternate",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Timeline xen kẽ về phía cuối." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Title */
export const Title: Story = {
  name: "Title",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Dùng `title` để hiển thị riêng phần thời gian." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Title Offset */
export const TitleOffset: Story = {
  name: "Title Offset",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Dùng `titleSpan` để đặt độ rộng vùng tiêu đề." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Semantic Sample */
export const SemanticSample: Story = {
  name: "Semantic Sample",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Đạt được style tuỳ chỉnh phong phú hơn nhờ cấu trúc semantic." },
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
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Timeline bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
