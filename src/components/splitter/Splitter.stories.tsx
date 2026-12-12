// Docs page and examples: splitter. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/size"
import Demo0Source from "./demo/size.tsx?raw"
import Demo1 from "./demo/control"
import Demo1Source from "./demo/control.tsx?raw"
import Demo2 from "./demo/vertical"
import Demo2Source from "./demo/vertical.tsx?raw"
import Demo3 from "./demo/collapsible"
import Demo3Source from "./demo/collapsible.tsx?raw"
import Demo4 from "./demo/collapsibleIcon"
import Demo4Source from "./demo/collapsibleIcon.tsx?raw"
import Demo5 from "./demo/multiple"
import Demo5Source from "./demo/multiple.tsx?raw"
import Demo6 from "./demo/group"
import Demo6Source from "./demo/group.tsx?raw"
import Demo7 from "./demo/lazy"
import Demo7Source from "./demo/lazy.tsx?raw"
import Demo8 from "./demo/customize"
import Demo8Source from "./demo/customize.tsx?raw"
import Demo9 from "./demo/style-class"
import Demo9Source from "./demo/style-class.tsx?raw"
import Demo10 from "./demo/reset"
import Demo10Source from "./demo/reset.tsx?raw"
import Demo11 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Bố cục chia panel có thể thay đổi kích thước" : "Resizable split panel layout"}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nCó thể dùng để phân tách các vùng theo chiều ngang hoặc chiều dọc. Dùng khi cần kéo để điều chỉnh kích thước từng vùng một cách tự do, hoặc cần chỉ định chiều rộng và chiều cao tối đa/tối thiểu của một vùng.\n\n## Ví dụ" : "## When To Use\n\nCan be used to separate areas horizontally or vertically. When you need to freely drag and adjust the size of each area. When you need to specify the maximum and minimum width and height of an area.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="splitter-demo-size" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Khởi tạo kích thước panel, giới hạn kích thước panel." : "Initialize panel size, panel size limit."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-control" title="Control mode" of={ControlMode} code={Demo1Source}>
        <DocMarkdown>{vi ? "Điều khiển kích thước của splitter. Khi một trong các panel vô hiệu hoá `resizable`, việc kéo sẽ bị vô hiệu hoá." : "Control the size of the splitter. When one of the panels disables `resizable`, dragging will be disabled."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-vertical" title="Vertical" of={Vertical} code={Demo2Source}>
        <DocMarkdown>{vi ? "Dùng bố cục dọc." : "Use vertical layout."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-collapsible" title="Collapsible" of={Collapsible} code={Demo3Source}>
        <DocMarkdown>{vi ? "Đặt `collapsible` để bật thu gọn. Có thể dùng `min` để giới hạn việc kéo mở rộng khi đang thu gọn." : "Set `collapsible` to enable collapse. Can through `min` to limit dragging to expand when collapsed."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-collapsibleicon" title="Control collapsible icons" of={ControlCollapsibleIcons} code={Demo4Source}>
        <DocMarkdown>{vi ? "Đặt `collapsible.showCollapsibleIcon` để điều khiển cách hiển thị icon thu gọn." : "Set `collapsible.showCollapsibleIcon` to control the display mode of collapsible icons."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-multiple" title="Multiple panels" of={MultiplePanels} code={Demo5Source}>
        <DocMarkdown>{vi ? "Nhiều panel." : "Multiple panels."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-group" title="Complex combination" of={ComplexCombination} code={Demo6Source}>
        <DocMarkdown>{vi ? "Panel kết hợp phức tạp, thu gọn nhanh, không cho phép đổi kích thước" : "Complex combination panel, quick folding, prohibited from changing size"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-lazy" title="Lazy" of={Lazy} code={Demo7Source}>
        <DocMarkdown>{vi ? "Chế độ lazy, khi kéo kích thước không cập nhật ngay mà chỉ cập nhật khi thả ra." : "Lazy mode, dragging does not update the size immediately, but updates when released."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-customize" title="Customize" of={Customize} code={Demo8Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh phần tử và style của handle" : "customize handle elements and style"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Splitter bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Splitter by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="splitter-demo-reset" title="Double-clicked reset" of={DoubleClickedReset} code={Demo10Source}>
        <DocMarkdown>{vi ? "Double-click vào dragger để đặt lại Splitter.Panel về kích thước mặc định." : "Double-click the dragger to reset the Splitter.Panel to its default size."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n> Component Splitter cần tính kích thước panel thông qua các phần tử con, vì vậy phần tử con của nó chỉ hỗ trợ `Splitter.Panel`.\n\n### Splitter\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| collapsible | `motion` để bật hiệu ứng thu gọn, `icon` để tuỳ chỉnh icon thu gọn | `{ motion?: boolean; icon?: { start?: ReactNode; end?: ReactNode } }` | - | × |\n| destroyOnHidden | Huỷ nội dung panel khi thu gọn (kích thước bằng 0). Áp dụng cho tất cả panel, có thể ghi đè ở từng panel | `boolean` | `false` | × |\n| draggerIcon | Icon dragger tuỳ chỉnh | `ReactNode` | - | × |\n| lazy | Chế độ lazy | `boolean` | `false` | × |\n| onCollapse | Hàm callback khi mở rộng hoặc thu gọn | `(collapsed: boolean[], sizes: number[]) => void` | - | × |\n| orientation | Hướng | `horizontal` \\| `vertical` | `horizontal` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| vertical | Hướng. Nếu có đồng thời với `orientation` thì `orientation` được ưu tiên | boolean | `false` | × |\n| onDraggerDoubleClick | Hàm callback được kích hoạt khi double-click vào dragger | `(index: number) => void` | - | × |\n| onResize | Hàm callback khi kích thước panel thay đổi | `(sizes: number[]) => void` | - | × |\n| onResizeEnd | Hàm callback khi kết thúc kéo | `(sizes: number[]) => void` | - | × |\n| onResizeStart | Hàm callback trước khi bắt đầu kéo | `(sizes: number[]) => void` | - | × |\n\n### Panel\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| collapsible | Thu gọn nhanh | `boolean \\| { start?: boolean; end?: boolean; showCollapsibleIcon?: boolean \\| 'auto' }` | `false` |\n| defaultSize | Kích thước panel ban đầu, hỗ trợ số (px) hoặc 'percent%' | `number \\| string` | - |\n| destroyOnHidden | Huỷ nội dung panel khi thu gọn (kích thước bằng 0). Ghi đè `destroyOnHidden` của Splitter | `boolean` | - |\n| max | Ngưỡng tối đa, hỗ trợ số (px) hoặc 'percent%' | `number \\| string` | - |\n| min | Ngưỡng tối thiểu, hỗ trợ số (px) hoặc 'percent%' | `number \\| string` | - |\n| resizable | Có bật kéo thả hay không | `boolean` | `true` |\n| size | Kích thước panel được điều khiển, hỗ trợ số (px) hoặc 'percent%' | `number \\| string` | - |\n\n## Semantic DOM" : "## API\n\n> The Splitter component needs to calculate the panel size through its child elements, so its child elements only support `Splitter.Panel`.\n\n### Splitter\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| collapsible | `motion` to enable collapse animation, `icon` to customize collapse icons | `{ motion?: boolean; icon?: { start?: ReactNode; end?: ReactNode } }` | - | × |\n| destroyOnHidden | Destroy panel content when collapsed (size is 0). Applies to all panels, can be overridden per panel | `boolean` | `false` | × |\n| draggerIcon | custom dragger icon | `ReactNode` | - | × |\n| lazy | Lazy mode | `boolean` | `false` | × |\n| onCollapse | Callback when expanding or collapsing | `(collapsed: boolean[], sizes: number[]) => void` | - | × |\n| orientation | Orientation direction | `horizontal` \\| `vertical` | `horizontal` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| vertical | Orientation. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | `false` | × |\n| onDraggerDoubleClick | Callback triggered when the dragger is double-clicked | `(index: number) => void` | - | × |\n| onResize | Panel size change callback | `(sizes: number[]) => void` | - | × |\n| onResizeEnd | Drag end callback | `(sizes: number[]) => void` | - | × |\n| onResizeStart | Callback before dragging starts | `(sizes: number[]) => void` | - | × |\n\n### Panel\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| collapsible | Quick folding | `boolean \\| { start?: boolean; end?: boolean; showCollapsibleIcon?: boolean \\| 'auto' }` | `false` |\n| defaultSize | Initial panel size support number for px or 'percent%' usage | `number \\| string` | - |\n| destroyOnHidden | Destroy panel content when collapsed (size is 0). Overrides Splitter's `destroyOnHidden` | `boolean` | - |\n| max | Maximum threshold support number for px or 'percent%' usage | `number \\| string` | - |\n| min | Minimum threshold support number for px or 'percent%' usage | `number \\| string` | - |\n| resizable | Whether to enable drag and drop | `boolean` | `true` |\n| size | Controlled panel size support number for px or 'percent%' usage | `number \\| string` | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo11 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Splitter" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Layout/Splitter",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Bố cục chia panel có thể thay đổi kích thước" } },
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
      description: { story: "Khởi tạo kích thước panel, giới hạn kích thước panel." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Control mode */
export const ControlMode: Story = {
  name: "Control mode",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Điều khiển kích thước của splitter. Khi một trong các panel vô hiệu hoá `resizable`, việc kéo sẽ bị vô hiệu hoá." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Vertical */
export const Vertical: Story = {
  name: "Vertical",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Dùng bố cục dọc." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Collapsible */
export const Collapsible: Story = {
  name: "Collapsible",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Đặt `collapsible` để bật thu gọn. Có thể dùng `min` để giới hạn việc kéo mở rộng khi đang thu gọn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Control collapsible icons */
export const ControlCollapsibleIcons: Story = {
  name: "Control collapsible icons",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Đặt `collapsible.showCollapsibleIcon` để điều khiển cách hiển thị icon thu gọn." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Multiple panels */
export const MultiplePanels: Story = {
  name: "Multiple panels",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Nhiều panel." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Complex combination */
export const ComplexCombination: Story = {
  name: "Complex combination",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Panel kết hợp phức tạp, thu gọn nhanh, không cho phép đổi kích thước" },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Lazy */
export const Lazy: Story = {
  name: "Lazy",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Chế độ lazy, khi kéo kích thước không cập nhật ngay mà chỉ cập nhật khi thả ra." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Customize */
export const Customize: Story = {
  name: "Customize",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh phần tử và style của handle" },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Splitter bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Double-clicked reset */
export const DoubleClickedReset: Story = {
  name: "Double-clicked reset",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Double-click vào dragger để đặt lại Splitter.Panel về kích thước mặc định." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}
