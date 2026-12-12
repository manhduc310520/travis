// Docs page and examples: collapse. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Collapse } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/accordion"
import Demo2Source from "./demo/accordion.tsx?raw"
import Demo3 from "./demo/mix"
import Demo3Source from "./demo/mix.tsx?raw"
import Demo4 from "./demo/borderless"
import Demo4Source from "./demo/borderless.tsx?raw"
import Demo5 from "./demo/custom"
import Demo5Source from "./demo/custom.tsx?raw"
import Demo6 from "./demo/icon"
import Demo6Source from "./demo/icon.tsx?raw"
import Demo7 from "./demo/noarrow"
import Demo7Source from "./demo/noarrow.tsx?raw"
import Demo8 from "./demo/extra"
import Demo8Source from "./demo/extra.tsx?raw"
import Demo9 from "./demo/ghost"
import Demo9Source from "./demo/ghost.tsx?raw"
import Demo10 from "./demo/collapsible"
import Demo10Source from "./demo/collapsible.tsx?raw"
import Demo11 from "./demo/style-class"
import Demo11Source from "./demo/style-class.tsx?raw"
import Demo12 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"accordion":{"description":"Nếu là true, Collapse được render dạng Accordion"},"activeKey":{"description":"Key của panel đang hoạt động","defaultValue":"Không có giá trị mặc định. Ở chế độ accordion, đó là key của panel đầu tiên"},"bordered":{"description":"Bật/tắt việc render viền quanh khối collapse"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"collapsible":{"description":"Chỉ định cách kích hoạt Collapse: nhấp vào icon, nhấp vào bất kỳ vùng nào ở header, hoặc vô hiệu hoá chính chức năng collapse"},"defaultActiveKey":{"description":"Key của panel được kích hoạt ban đầu"},"destroyOnHidden":{"description":"Huỷ panel không hoạt động"},"expandIcon":{"description":"Tuỳ chỉnh icon mở rộng của collapse"},"expandIconPlacement":{"description":"Đặt vị trí của icon mở rộng"},"ghost":{"description":"Làm collapse không viền và nền trong suốt"},"size":{"description":"Đặt kích thước của collapse"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"onChange":{"description":"Hàm callback được thực thi khi panel đang hoạt động thay đổi"},"items":{"description":"Nội dung các mục của collapse"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Vùng nội dung có thể thu gọn và mở rộng." : "A content area which can be collapsed and expanded."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Có thể dùng để nhóm hoặc ẩn các vùng phức tạp nhằm giữ trang gọn gàng.\n- `Accordion` là một dạng đặc biệt của `Collapse`, chỉ cho phép mở rộng một panel tại một thời điểm.\n\n## Ví dụ" : "## When To Use\n\n- Can be used to group or hide complex regions to keep the page clean.\n- `Accordion` is a special kind of `Collapse`, which allows only one panel to be expanded at a time.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="collapse-demo-basic" title="Collapse" of={Collapse2} code={Demo0Source}>
        <DocMarkdown>{vi ? "Mặc định, có thể mở rộng bất kỳ số lượng panel nào cùng lúc. Trong ví dụ này panel đầu tiên được mở rộng." : "By default, any number of panels can be expanded at a time. The first panel is expanded in this example."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-size" title="Size" of={Size} code={Demo1Source}>
        <DocMarkdown>{vi ? "FABi CMS Design System hỗ trợ kích thước collapse mặc định cũng như kích thước lớn và nhỏ.\n\nNếu muốn collapse lớn hoặc nhỏ, hãy đặt thuộc tính `size` là `large` hoặc `small` tương ứng. Bỏ qua thuộc tính `size` để có collapse với kích thước `medium` mặc định." : "FABi CMS Design System supports a default collapse size as well as a large and small size.\n\nIf a large or small collapse is desired, set the `size` property to either `large` or `small` respectively. Omit the `size` property for a collapse with the default `medium` size."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-accordion" title="Accordion" of={Accordion} code={Demo2Source}>
        <DocMarkdown>{vi ? "Ở chế độ accordion, chỉ một panel được mở rộng tại một thời điểm." : "In accordion mode, only one panel can be expanded at a time."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-mix" title="Nested panel" of={NestedPanel} code={Demo3Source}>
        <DocMarkdown>{vi ? "`Collapse` được lồng bên trong `Collapse`." : "`Collapse` is nested inside the `Collapse`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-borderless" title="Borderless" of={Borderless} code={Demo4Source}>
        <DocMarkdown>{vi ? "Kiểu Collapse không viền." : "A borderless style of Collapse."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-custom" title="Custom Panel" of={CustomPanel} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh nền, viền, margin và icon cho từng panel." : "Customize the background, border, margin styles and icon for each panel."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-icon" title="Panel with icon" of={PanelWithIcon} code={Demo6Source}>
        <DocMarkdown>{vi ? "Thêm icon vào tiêu đề panel. Một `<svg>` trần từ thư viện icon bên thứ ba (ví dụ lucide, react-icons) vẫn được canh giữa theo chiều dọc so với chữ tiêu đề." : "Add an icon to the panel title. A bare `<svg>` from a third-party icon library (e.g. lucide, react-icons) stays vertically centred with the title text."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-noarrow" title="No arrow" of={NoArrow} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể ẩn icon mũi tên bằng cách truyền `showArrow={false}` cho component `CollapsePanel`." : "You can hide the arrow icon by passing `showArrow={false}` to `CollapsePanel` component."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-extra" title="Extra node" of={ExtraNode} code={Demo8Source}>
        <DocMarkdown>{vi ? "Render một phần tử bổ sung ở góc trên bên phải của mỗi panel." : "Render extra element in the top-right corner of each panel."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-ghost" title="Ghost Collapse" of={GhostCollapse} code={Demo9Source}>
        <DocMarkdown>{vi ? "Làm nền của collapse trong suốt." : "Making collapse's background to transparent."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-collapsible" title="Collapsible" of={Collapsible} code={Demo10Source}>
        <DocMarkdown>{vi ? "Chỉ định vùng kích hoạt của collapsible bằng `collapsible`." : "Specify the trigger area of collapsible by `collapsible`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="collapse-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo11Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Collapse bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Collapse by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Collapse\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| accordion | Nếu là true, Collapse được render dạng Accordion | boolean | false | × |\n| activeKey | Key của panel đang hoạt động | string\\[] \\| string <br/> number\\[] \\| number | Không có giá trị mặc định. Ở [chế độ accordion](#collapse-demo-accordion), đó là key của panel đầu tiên | × |\n| bordered | Bật/tắt việc render viền quanh khối collapse | boolean | true | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| collapsible | Chỉ định cách kích hoạt Collapse: nhấp vào icon, nhấp vào bất kỳ vùng nào ở header, hoặc vô hiệu hoá chính chức năng collapse | `header` \\| `icon` \\| `disabled` | - | × |\n| defaultActiveKey | Key của panel được kích hoạt ban đầu | string\\[] \\| string <br/> number\\[] \\| number | - | × |\n| destroyOnHidden | Huỷ panel không hoạt động | boolean | false | × |\n| expandIcon | Tuỳ chỉnh icon mở rộng của collapse | (panelProps) => ReactNode | - | ✓ |\n| expandIconPlacement | Đặt vị trí của icon mở rộng | `start` \\| `end` | `start` | × |\n| ghost | Làm collapse không viền và nền trong suốt | boolean | false | × |\n| size | Đặt kích thước của collapse | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onChange | Hàm callback được thực thi khi panel đang hoạt động thay đổi | function | - | × |\n| items | Nội dung các mục của collapse | [ItemType](#itemtype) | - | × |\n\n### ItemType\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| classNames | className của cấu trúc semantic | [`Record<header \\| body, string>`](#semantic-dom) | - |\n| collapsible | Chỉ định panel có thể thu gọn hay không, hoặc vùng kích hoạt của collapsible | `header` \\| `icon` \\| `disabled` | - |\n| children | Nội dung vùng body | ReactNode | - |\n| extra | Phần tử bổ sung ở góc | ReactNode | - |\n| forceRender | Bắt buộc render nội dung của panel, thay vì render lười sau khi nhấp vào header | boolean | false |\n| key | Key duy nhất để phân biệt panel với các panel cùng cấp | string \\| number | - |\n| label | Tiêu đề của panel | ReactNode | - |\n| showArrow | Nếu là false, panel sẽ không hiển thị icon mũi tên. Nếu là false, collapsible không thể đặt là icon | boolean | true |\n| styles | Style của Semantic DOM | [`Record<header \\| body, CSSProperties>`](#semantic-dom) | - |\n\n## Semantic DOM" : "## API\n\n### Collapse\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| accordion | If true, Collapse renders as Accordion | boolean | false | × |\n| activeKey | Key of the active panel | string\\[] \\| string <br/> number\\[] \\| number | No default value. In [accordion mode](#collapse-demo-accordion), it's the key of the first panel | × |\n| bordered | Toggles rendering of the border around the collapse block | boolean | true | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| collapsible | Specify how to trigger Collapse. Either by clicking icon or by clicking any area in header or disable collapse functionality itself | `header` \\| `icon` \\| `disabled` | - | × |\n| defaultActiveKey | Key of the initial active panel | string\\[] \\| string <br/> number\\[] \\| number | - | × |\n| destroyOnHidden | Destroy Inactive Panel | boolean | false | × |\n| expandIcon | Customize the collapse expand icon | (panelProps) => ReactNode | - | ✓ |\n| expandIconPlacement | Set expand icon placement | `start` \\| `end` | `start` | × |\n| ghost | Make the collapse borderless and its background transparent | boolean | false | × |\n| size | Set the size of collapse | `large` \\| `medium` \\| `small` | `medium` | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| onChange | Callback function executed when active panel is changed | function | - | × |\n| items | collapse items content | [ItemType](#itemtype) | - | × |\n\n### ItemType\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| classNames | Semantic structure className | [`Record<header \\| body, string>`](#semantic-dom) | - |\n| collapsible | Specify whether the panel be collapsible or the trigger area of collapsible | `header` \\| `icon` \\| `disabled` | - |\n| children | Body area content | ReactNode | - |\n| extra | The extra element in the corner | ReactNode | - |\n| forceRender | Forced render of content on panel, instead of lazy rendering after clicking on header | boolean | false |\n| key | Unique key identifying the panel from among its siblings | string \\| number | - |\n| label | Title of the panel | ReactNode | - |\n| showArrow | If false, panel will not show arrow icon. If false, collapsible can't be set as icon | boolean | true |\n| styles | Semantic DOM style | [`Record<header \\| body, CSSProperties>`](#semantic-dom) | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo12 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Collapse" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Collapse",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Vùng nội dung có thể thu gọn và mở rộng." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"items":[{"key":"1","label":"Panel header","children":"Panel content"}]},
  argTypes: {"accordion":{"description":"If true, Collapse renders as Accordion","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"activeKey":{"description":"Key of the active panel","table":{"type":{"summary":"string[] | string / number[] | number"},"defaultValue":{"summary":"No default value. In accordion mode, it's the key of the first panel"}},"control":{"type":"object"}},"bordered":{"description":"Toggles rendering of the border around the collapse block","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"collapsible":{"description":"Specify how to trigger Collapse. Either by clicking icon or by clicking any area in header or disable collapse functionality itself","table":{"type":{"summary":"header | icon | disabled"}},"control":{"type":"select"},"options":["header","icon","disabled"]},"defaultActiveKey":{"description":"Key of the initial active panel","table":{"type":{"summary":"string[] | string / number[] | number"}},"control":{"type":"object"}},"destroyOnHidden":{"description":"Destroy Inactive Panel","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"expandIcon":{"description":"Customize the collapse expand icon","table":{"type":{"summary":"(panelProps) => ReactNode"}},"control":false},"expandIconPlacement":{"description":"Set expand icon placement","table":{"type":{"summary":"start | end"},"defaultValue":{"summary":"start"}},"control":{"type":"select"},"options":["start","end"]},"ghost":{"description":"Make the collapse borderless and its background transparent","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"size":{"description":"Set the size of collapse","table":{"type":{"summary":"large | medium | small"},"defaultValue":{"summary":"medium"}},"control":{"type":"select"},"options":["large","medium","small"]},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"onChange":{"description":"Callback function executed when active panel is changed","table":{"type":{"summary":"function"}},"action":"onChange"},"items":{"description":"collapse items content","table":{"type":{"summary":"ItemType"}},"control":false}},
  render: (args) => <Collapse {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Collapse, 'Collapse']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Collapse */
export const Collapse2: Story = {
  name: "Collapse",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Mặc định, có thể mở rộng bất kỳ số lượng panel nào cùng lúc. Trong ví dụ này panel đầu tiên được mở rộng." },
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
      description: { story: "FABi CMS Design System hỗ trợ kích thước collapse mặc định cũng như kích thước lớn và nhỏ.\n\nNếu muốn collapse lớn hoặc nhỏ, hãy đặt thuộc tính `size` là `large` hoặc `small` tương ứng. Bỏ qua thuộc tính `size` để có collapse với kích thước `medium` mặc định." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Accordion */
export const Accordion: Story = {
  name: "Accordion",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Ở chế độ accordion, chỉ một panel được mở rộng tại một thời điểm." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Nested panel */
export const NestedPanel: Story = {
  name: "Nested panel",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "`Collapse` được lồng bên trong `Collapse`." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Borderless */
export const Borderless: Story = {
  name: "Borderless",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Kiểu Collapse không viền." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Custom Panel */
export const CustomPanel: Story = {
  name: "Custom Panel",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh nền, viền, margin và icon cho từng panel." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Panel with icon */
export const PanelWithIcon: Story = {
  name: "Panel with icon",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Thêm icon vào tiêu đề panel. Một `<svg>` trần từ thư viện icon bên thứ ba (ví dụ lucide, react-icons) vẫn được canh giữa theo chiều dọc so với chữ tiêu đề." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** No arrow */
export const NoArrow: Story = {
  name: "No arrow",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể ẩn icon mũi tên bằng cách truyền `showArrow={false}` cho component `CollapsePanel`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Extra node */
export const ExtraNode: Story = {
  name: "Extra node",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Render một phần tử bổ sung ở góc trên bên phải của mỗi panel." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Ghost Collapse */
export const GhostCollapse: Story = {
  name: "Ghost Collapse",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Làm nền của collapse trong suốt." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Collapsible */
export const Collapsible: Story = {
  name: "Collapsible",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Chỉ định vùng kích hoạt của collapsible bằng `collapsible`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Collapse bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}
