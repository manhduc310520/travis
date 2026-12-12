// Docs page and examples: spin. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Spin } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/nested"
import Demo2Source from "./demo/nested.tsx?raw"
import Demo3 from "./demo/tip"
import Demo3Source from "./demo/tip.tsx?raw"
import Demo4 from "./demo/delayAndDebounce"
import Demo4Source from "./demo/delayAndDebounce.tsx?raw"
import Demo5 from "./demo/custom-indicator"
import Demo5Source from "./demo/custom-indicator.tsx?raw"
import Demo6 from "./demo/percent"
import Demo6Source from "./demo/percent.tsx?raw"
import Demo7 from "./demo/style-class"
import Demo7Source from "./demo/style-class.tsx?raw"
import Demo8 from "./demo/fullscreen"
import Demo8Source from "./demo/fullscreen.tsx?raw"
import Demo9 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"delay":{"description":"Chỉ định độ trễ tính bằng mili giây cho trạng thái đang tải (tránh nhấp nháy)"},"description":{"description":"Tuỳ chỉnh nội dung mô tả"},"fullscreen":{"description":"Hiển thị lớp nền phủ cùng với component `Spin`"},"indicator":{"description":"React node của indicator quay"},"percent":{"description":"Phần trăm tiến độ, khi đặt là `auto` sẽ là tiến độ không xác định"},"size":{"description":"Kích thước của Spin, các lựa chọn: `small`, `medium` và `large`"},"spinning":{"description":"Spin có hiển thị hay không"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng cho trạng thái đang tải của một trang hoặc một khối nội dung." : "Used for the loading status of a page or a block."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi một phần của trang đang chờ dữ liệu bất đồng bộ hoặc đang trong quá trình render, một hiệu ứng tải phù hợp có thể giúp giảm bớt sự sốt ruột của người dùng.\n\n## Ví dụ" : "## When To Use\n\nWhen part of the page is waiting for asynchronous data or during a rendering process, an appropriate loading animation can effectively alleviate users' inquietude.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="spin-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Trạng thái đang tải đơn giản." : "A simple loading status."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-size" title="Size" of={Size} code={Demo1Source}>
        <DocMarkdown>{vi ? "`Spin` cỡ nhỏ dùng khi tải văn bản, `Spin` cỡ mặc định dùng khi tải khối cấp card, và `Spin` cỡ lớn dùng khi tải cả **trang**." : "A small `Spin` is used for loading text, default sized `Spin` for loading a card-level block, and large `Spin` used for loading a **page**."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-nested" title="Embedded mode" of={EmbeddedMode} code={Demo2Source}>
        <DocMarkdown>{vi ? "Đặt nội dung vào bên trong `Spin` sẽ chuyển nội dung đó sang trạng thái đang tải." : "Embedding content into `Spin` will set it into loading state."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-tip" title="Customized description" of={CustomizedDescription} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh văn bản mô tả." : "Customize the description text."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-delayanddebounce" title="Delay" of={Delay} code={Demo4Source}>
        <DocMarkdown>{vi ? "Chỉ định độ trễ cho trạng thái đang tải. Nếu `spinning` kết thúc trong thời gian trễ, trạng thái đang tải sẽ không xuất hiện." : "Specifies a delay for loading state. If `spinning` ends during delay, loading status won't appear."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-custom-indicator" title="Custom spinning indicator" of={CustomSpinningIndicator} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng indicator tải tuỳ chỉnh." : "Use custom loading indicator."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-percent" title="Progress" of={Progress} code={Demo6Source}>
        <DocMarkdown>{vi ? "Hiển thị tiến độ. Khi đặt `percent=\"auto\"`, một tiến độ không xác định sẽ được hiển thị." : "Show the progress. When `percent=\"auto\"` is set, an indeterminate progress will be displayed."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Spin bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Spin by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="spin-demo-fullscreen" title="Fullscreen" of={Fullscreen} code={Demo8Source}>
        <DocMarkdown>{vi ? "Chế độ `fullscreen` rất phù hợp để tạo trình tải trang. Nó thêm một lớp phủ mờ với spinner ở giữa." : "The `fullscreen` mode is perfect for creating page loaders. It adds a dimmed overlay with a centered spinner."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| delay | Chỉ định độ trễ tính bằng mili giây cho trạng thái đang tải (tránh nhấp nháy) | number (milliseconds) | - | × |\n| description | Tuỳ chỉnh nội dung mô tả | ReactNode | - | × |\n| fullscreen | Hiển thị lớp nền phủ cùng với component `Spin` | boolean | false | × |\n| indicator | React node của indicator quay | ReactNode | - | ✓ |\n| percent | Phần trăm tiến độ, khi đặt là `auto` sẽ là tiến độ không xác định | number \\| 'auto' | - | × |\n| size | Kích thước của Spin, các lựa chọn: `small`, `medium` và `large` | string | `medium` | × |\n| spinning | Spin có hiển thị hay không | boolean | true | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Phương thức tĩnh\n\n- `Spin.setDefaultIndicator(indicator: ReactNode)`\n\n  Bạn có thể định nghĩa phần tử spin mặc định trên toàn cục.\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| delay | Specifies a delay in milliseconds for loading state (prevent flush) | number (milliseconds) | - | × |\n| description | Customize description content | ReactNode | - | × |\n| fullscreen | Display a backdrop with the `Spin` component | boolean | false | × |\n| indicator | React node of the spinning indicator | ReactNode | - | ✓ |\n| percent | The progress percentage, when set to `auto`, it will be an indeterminate progress | number \\| 'auto' | - | × |\n| size | The size of Spin, options: `small`, `medium` and `large` | string | `medium` | × |\n| spinning | Whether Spin is visible | boolean | true | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n\n### Static Method\n\n- `Spin.setDefaultIndicator(indicator: ReactNode)`\n\n  You can define default spin element globally.\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo9 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Spin" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Feedback/Spin",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng cho trạng thái đang tải của một trang hoặc một khối nội dung." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {},
  argTypes: {"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props }) => Record<SemanticDOM, string>"}},"control":false},"delay":{"description":"Specifies a delay in milliseconds for loading state (prevent flush)","table":{"type":{"summary":"number (milliseconds)"}},"control":false},"description":{"description":"Customize description content","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"fullscreen":{"description":"Display a backdrop with the `Spin` component","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"indicator":{"description":"React node of the spinning indicator","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"percent":{"description":"The progress percentage, when set to `auto`, it will be an indeterminate progress","table":{"type":{"summary":"number | 'auto'"}},"control":false},"size":{"description":"The size of Spin, options: `small`, `medium` and `large`","table":{"type":{"summary":"string"},"defaultValue":{"summary":"medium"}},"control":{"type":"text"}},"spinning":{"description":"Whether Spin is visible","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props }) => Record<SemanticDOM, CSSProperties>"}},"control":false}},
  render: (args) => <Spin {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Spin, 'Spin']]).get(el.type) ?? 'Component'),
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
      description: { story: "Trạng thái đang tải đơn giản." },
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
      description: { story: "`Spin` cỡ nhỏ dùng khi tải văn bản, `Spin` cỡ mặc định dùng khi tải khối cấp card, và `Spin` cỡ lớn dùng khi tải cả **trang**." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Embedded mode */
export const EmbeddedMode: Story = {
  name: "Embedded mode",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Đặt nội dung vào bên trong `Spin` sẽ chuyển nội dung đó sang trạng thái đang tải." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Customized description */
export const CustomizedDescription: Story = {
  name: "Customized description",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh văn bản mô tả." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Delay */
export const Delay: Story = {
  name: "Delay",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Chỉ định độ trễ cho trạng thái đang tải. Nếu `spinning` kết thúc trong thời gian trễ, trạng thái đang tải sẽ không xuất hiện." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom spinning indicator */
export const CustomSpinningIndicator: Story = {
  name: "Custom spinning indicator",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng indicator tải tuỳ chỉnh." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Progress */
export const Progress: Story = {
  name: "Progress",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị tiến độ. Khi đặt `percent=\"auto\"`, một tiến độ không xác định sẽ được hiển thị." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Spin bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Fullscreen */
export const Fullscreen: Story = {
  name: "Fullscreen",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Chế độ `fullscreen` rất phù hợp để tạo trình tải trang. Nó thêm một lớp phủ mờ với spinner ở giữa." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}
